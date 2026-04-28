export function generateDemoData(company, ticker) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return {
    company,
    ticker: ticker.toUpperCase(),
    date: today,
    themes: [
      {
        id: 1,
        headline: 'Margin Expansion Amid Disciplined Cost Management',
        summary: `${company} continues to post improving operating margins as management executes on its efficiency roadmap. Investors are watching whether gains are structural or one-time in nature.`,
      },
      {
        id: 2,
        headline: 'Competitive Landscape Intensifying in Core Markets',
        summary: `New entrants and established rivals are accelerating product launches, putting pricing power and market share under scrutiny heading into the next earnings cycle.`,
      },
      {
        id: 3,
        headline: 'Regulatory Tailwinds and Headwinds in Equal Measure',
        summary: `Pending rule-making in key jurisdictions could reshape ${company}'s addressable market. The IR team should be prepared for increased investor questions on compliance posture.`,
      },
    ],
    items: [
      {
        rank: 1,
        title: `${company} Q1 Earnings Beat Consensus on EPS and Revenue`,
        source: 'The Wall Street Journal',
        sourceType: 'press',
        whyItMatters: `Beat EPS by $0.08 and revenue by 1.4%; transaction margins improved 40 bps year-over-year. Sets a constructive tone entering the quarter but raises the bar for guidance.`,
        action: 'Prepare updated guidance narrative and key-message one-pager for investor calls.',
        owner: 'IR Team',
      },
      {
        rank: 2,
        title: `Goldman Sachs Upgrades ${ticker.toUpperCase()} to Buy, Raises Price Target to $90`,
        source: 'Bloomberg',
        sourceType: 'analyst',
        whyItMatters: `First major sell-side upgrade in six months; likely to drive increased retail and institutional interest. Buy-side may re-evaluate underweight positions.`,
        action: 'Conduct targeted outreach to top-20 holders; schedule non-deal roadshow for next month.',
        owner: 'IR Director',
      },
      {
        rank: 3,
        title: 'CFPB Finalizing Rules on Consumer Lending Disclosure Requirements',
        source: 'Reuters',
        sourceType: 'regulatory',
        whyItMatters: `Proposed rules could affect reporting requirements for ~15% of revenue. Uncertainty may prompt sell-side to model downside scenarios ahead of finalization.`,
        action: 'Draft regulatory risk FAQ for investor inquiries; coordinate with Legal on public comment.',
        owner: 'Legal / IR',
      },
      {
        rank: 4,
        title: `Primary Competitor Reports Quarter Miss — Highlights ${company}'s Relative Strength`,
        source: 'Financial Times',
        sourceType: 'press',
        whyItMatters: `Competitor missed on revenue and cut forward guidance by 8%. Relative outperformance narrative may attract momentum investors and prompt favorable media coverage.`,
        action: 'Update competitive positioning deck; prepare talking points on market share dynamics.',
        owner: 'IR Analyst',
      },
      {
        rank: 5,
        title: `CFO Files Form 4: $2M Open-Market Sale of ${ticker.toUpperCase()} Shares`,
        source: 'SEC EDGAR',
        sourceType: 'filing',
        whyItMatters: `Insider sales are routinely flagged by activist monitors and retail investors. Proactive communication of trading plan details can pre-empt negative sentiment.`,
        action: 'Prepare holding rationale talking points; confirm 10b5-1 plan details are publicly disclosed.',
        owner: 'IR Director',
      },
    ],
  }
}

export const SOURCE_STYLES = {
  press: { label: 'Press', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  analyst: { label: 'Sell-Side', bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  regulatory: { label: 'Regulatory', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  filing: { label: 'SEC Filing', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
}
