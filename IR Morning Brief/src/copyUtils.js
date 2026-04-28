export function buildEmailText(data) {
  const { company, ticker, date, themes, items } = data
  const lines = []

  lines.push(`IR MORNING BRIEF — ${company} (${ticker})`)
  lines.push(date)
  lines.push('='.repeat(60))
  lines.push('')
  lines.push('TOP THEMES')
  lines.push('-'.repeat(40))
  themes.forEach((t, i) => {
    lines.push(`${i + 1}. ${t.headline}`)
    lines.push(`   ${t.summary}`)
    lines.push('')
  })

  lines.push('TOP 5 ITEMS TO WATCH')
  lines.push('-'.repeat(40))
  items.forEach((item) => {
    lines.push(`#${item.rank} — ${item.title}`)
    lines.push(`Source: ${item.source}`)
    lines.push(`Why it matters: ${item.whyItMatters}`)
    lines.push(`Action: ${item.action}`)
    lines.push(`Owner: ${item.owner}`)
    lines.push('')
  })

  return lines.join('\n')
}

export function buildSlackText(data) {
  const { company, ticker, date, themes, items } = data
  const lines = []

  lines.push(`*IR Morning Brief — ${company} (${ticker})*`)
  lines.push(`_${date}_`)
  lines.push('')
  lines.push('*:bar_chart: Top Themes*')
  themes.forEach((t, i) => {
    lines.push(`>${i + 1}. *${t.headline}*`)
    lines.push(`>${t.summary}`)
    lines.push('>')
  })

  lines.push('')
  lines.push('*:newspaper: Top 5 Items*')
  items.forEach((item) => {
    lines.push(`*${item.rank}. ${item.title}*`)
    lines.push(`_${item.source}_`)
    lines.push(`• *Why:* ${item.whyItMatters}`)
    lines.push(`• *Action:* ${item.action}`)
    lines.push(`• *Owner:* ${item.owner}`)
    lines.push('')
  })

  return lines.join('\n')
}
