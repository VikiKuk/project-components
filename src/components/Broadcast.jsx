/**
 * Раздел "Эфир" — список текущих передач
 * @component
 * @param {Object} props
 * @param {{text:string, href:string}[]} [props.items=[]]
 */

export default function Broadcast({ items = [] }) {
  return (
    <section>
      <h3>Эфир</h3>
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