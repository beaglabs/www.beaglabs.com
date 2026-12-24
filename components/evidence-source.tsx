export function EvidenceSource({ url, className, showArrow = false }: {
  url: string
  className: string
  showArrow?: boolean
}) {
  const label = url.replace(/^https?:\/\//, '')

  if (/^https:\/\/beaglabs\.com\/products\/papyrus(?:[?#]|$)/.test(url)) {
    return <span className="break-all">{label} (retired page)</span>
  }

  return (
    <a href={url} rel="noopener noreferrer" target="_blank" className={className}>
      {label}{showArrow ? ' ↗' : ''}
    </a>
  )
}
