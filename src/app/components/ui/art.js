// A picture from public/images, used like a react-icons glyph: it sizes by the
// font size unless a width or height is given. An aria-label makes it readable
// to screen readers; without one it is decoration.
export default function art(file) {
  function Art({ className = '', size, style, 'aria-label': label, ...props }) {
    const sized = size || /(^|\s)!?(h|w|size)-/.test(className);
    // A small local SVG: next/image would add nothing.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/images/${file}.svg`} alt={label || ''} aria-hidden={label ? undefined : true} draggable="false"
      className={`${sized ? '' : 'h-[1.25em] w-[1.25em]'} shrink-0 ${className}`}
      style={size ? { width: size, height: size, ...style } : style} {...props} />;
  }
  return Art;
}
