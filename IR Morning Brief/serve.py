import http.server
import os
import sys
import subprocess
import tempfile
import urllib.parse

ALLOWED_HOSTS = frozenset({
    'finance.yahoo.com',
    'feeds.finance.yahoo.com',
    'news.google.com',
    'www.marketwatch.com',
    'feeds.marketwatch.com',
    'api.stocktwits.com',
})

HOST_REFERER = {
    'finance.yahoo.com':       'https://finance.yahoo.com/',
    'feeds.finance.yahoo.com': 'https://finance.yahoo.com/',
    'news.google.com':         'https://news.google.com/',
    'www.marketwatch.com':     'https://www.marketwatch.com/',
    'feeds.marketwatch.com':   'https://www.marketwatch.com/',
    'api.stocktwits.com':      'https://stocktwits.com/',
}

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path == '/proxy':
            self._proxy(parsed.query)
        else:
            super().do_GET()

    def _proxy(self, query_string):
        params = urllib.parse.parse_qs(query_string)
        target = params.get('url', [''])[0]
        if not target:
            self.send_error(400, 'Missing url parameter')
            return
        tp = urllib.parse.urlparse(target)
        if tp.scheme not in ('http', 'https') or tp.hostname not in ALLOWED_HOSTS:
            self.send_error(403, 'URL not allowed')
            return

        referer = HOST_REFERER.get(tp.hostname, f'https://{tp.hostname}/')

        # Use curl subprocess — bypasses Python TLS fingerprinting that feeds detect
        tmp_fd, tmp_path = tempfile.mkstemp(suffix='.xml')
        os.close(tmp_fd)
        try:
            result = subprocess.run([
                'curl', '-s', '-L', '--max-time', '12', '--compressed',
                '-H', 'User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                '-H', 'Accept: application/rss+xml, application/xml, text/xml, */*',
                '-H', 'Accept-Language: en-US,en;q=0.9',
                '-H', f'Referer: {referer}',
                '-o', tmp_path,
                '-w', '%{http_code}',
                target,
            ], capture_output=True, timeout=15)

            status_raw = result.stdout.decode(errors='replace').strip()
            status = int(status_raw) if status_raw.isdigit() else 502

            if status not in (200, 203):
                msg = 'Rate limited - try again in a moment' if status == 429 else f'Upstream returned {status}'
                self.send_error(status, msg)
                return

            with open(tmp_path, 'rb') as f:
                body = f.read()

            ct = 'application/xml; charset=utf-8'

            self.send_response(200)
            self.send_header('Content-Type', ct)
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Cache-Control', 'no-cache')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        except subprocess.TimeoutExpired:
            self.send_error(504, 'Proxy timeout')
        except Exception as e:
            self.send_error(502, str(e)[:120])
        finally:
            try:
                os.unlink(tmp_path)
            except OSError:
                pass

    def log_message(self, fmt, *args):
        pass

os.chdir(os.path.dirname(os.path.abspath(__file__)) if '__file__' in dir() else '/tmp')
port = int(sys.argv[1]) if len(sys.argv) > 1 else 3400
with http.server.HTTPServer(('', port), Handler) as s:
    print(f'IR Morning Brief running on http://localhost:{port}')
    s.serve_forever()
