/**
 * Секция "Посещаемое" (список популярных ссылок)
 * @component
 * @param {Object} props
 * @param {{text: string, href: string}[]} [props.items=[]]
 */

export default function Popular({ items = [] }) {
  return (
    <section>
      <h3>Посещаемое</h3>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <a href={it.href}>{it.text}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}