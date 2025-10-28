/**
 * Отображает текущие курсы валют и стоимости нефти
 * @component
 * @param {Object} props
 * @param {{label: string, value: string, change?: string}[]} [props.items=[]]
 */

export default function ExchangeRates({ items = [] }) {
  return (
    <div>
      {items.map((x, i) => (
        <span key={i} style={{ marginRight: 12 }}>
          <strong>{x.label}</strong> {x.value}
          {x.change ? ` ${x.change}` : ""}
        </span>
      ))}
    </div>
  );
}