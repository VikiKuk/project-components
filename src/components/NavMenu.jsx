/**
 * Горизонтальное навигационное меню
 * @component
 * @param {Object} props
 * @param {{label: string, href: string}[]} [props.items=[]]
 */

export default function NavMenu({ items = [] }) {
  return (
    <nav>
      {items.map((m, i) => (
        <a key={i} href={m.href} style={{ marginRight: 10 }}>
          {m.label}
        </a>
      ))}
    </nav>
  );
}