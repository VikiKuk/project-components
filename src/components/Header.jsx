import NewsSection from "./NewsSection";
import ExchangeRates from "./ExchangeRates";
import NavMenu from "./NavMenu";

/**
 * Верхний блок: новости, курсы валют и меню
 * @component
 * @param {Object} props
 * @param {Array} [props.newsItems=[]]
 * @param {Array} [props.rates=[]]
 * @param {Array} [props.menuItems=[]]
 */

export default function Header({ newsItems = [], rates = [], menuItems = [] }) {
  return (
    <header>
      <NewsSection title="Сейчас в СМИ" items={newsItems} />
      <ExchangeRates items={rates} />
      <NavMenu items={menuItems} />
    </header>
  );
}