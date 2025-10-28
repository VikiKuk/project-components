/**
 * Телепрограмма — список передач
 * @component
 * @param {Object} props
 * @param {{time:string,title:string,channel:string, href?:string}[]} [props.items=[]]
 */

export default function TVProgram({ items = [] }) {
  return (
    <section>
      <h3>Телепрограмма</h3>
      <ul>
        {items.map((p, i) => (
          <li key={i}>
            {p.time}{" "}
            {p.href ? <a href={p.href}>{p.title}</a> : p.title} — {p.channel}
          </li>
        ))}
      </ul>
    </section>
  );
}