import NewsItem from "./NewsItem";

/**
 * Секция новостей (список элементов)
 * @component
 * @param {Object} props
 * @param {{icon: string|JSX.Element, text: string, href: string}[]} [props.items=[]] - массив новостей
 * @param {string} [props.title] - заголовок секции (например: "Сейчас в СМИ")
 */

export default function NewsSection({ items = [], title = "Новости" }) {
  return (
    <section>
      <h3>{title}</h3>
      <div>
        {items.map((n, i) => (
          <NewsItem key={i} icon={n.icon} text={n.text} href={n.href} />
        ))}
      </div>
    </section>
  );
}