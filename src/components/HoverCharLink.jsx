/**
 * Recreates Reference A's dual-line staggered character-swap hover link animation
 * while preserving clean screen-reader semantics via aria-label / sr-only text.
 */
export default function HoverCharLink({
  as: Component = 'button',
  text,
  prefix = null,
  className = '',
  italic = true,
  ...props
}) {
  const chars = Array.from(text);

  return (
    <Component className={`group inline-flex items-baseline gap-1.5 ${className}`} {...props}>
      {prefix && (
        <span className="font-mono text-[10px] tracking-[0.14em] opacity-55 transition-opacity group-hover:opacity-100">
          {prefix}
        </span>
      )}
      <span className={`hover-char-wrap ${italic ? 'font-serif italic' : ''}`} aria-label={text}>
        <span aria-hidden="true" className="hover-char-line is-primary">
          {chars.map((ch, i) => (
            <span
              key={`p-${i}`}
              className="hover-char-glyph"
              style={{ '--char-idx': i }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </span>
        <span aria-hidden="true" className="hover-char-line is-secondary">
          {chars.map((ch, i) => (
            <span
              key={`s-${i}`}
              className="hover-char-glyph"
              style={{ '--char-idx': i }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </span>
      </span>
    </Component>
  );
}
