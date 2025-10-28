/**
 * Отдельная новостная строка
 * @component
 * @param {Object} props
 * @param {string|JSX.Element} props.icon - иконка новости
 * @param {string} props.text - текст новости
 * @param {string} props.href - ссылка
 */

export default function NewsItem({ icon, text, href }) {
  return (
    <div>
      <span style={{ marginRight: 6 }}>{icon}</span>
      <a href={href}>{text}</a>
    </div>
  );
}