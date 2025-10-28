/**
 * Рекламный баннер/картинка
 * @component
 * @param {Object} props
 * @param {string} props.src
 * @param {string} [props.alt="Баннер"]
 * @param {string} [props.href]
 */

export default function Banner({ src, alt = "Баннер", href }) {
  const img = <img src={src} alt={alt} />;
  return <div>{href ? <a href={href}>{img}</a> : img}</div>;
}