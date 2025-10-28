/**
 * Раздел "Карта" с произвольным заголовком
 * @component
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 */

export default function MapSection({ title, subtitle }) {
  return (
    <section>
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </section>
  );
}