import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Banner from "./components/Banner";
import Weather from "./components/Weather";
import Popular from "./components/Popular";
import MapSection from "./components/MapSection";
import TVProgram from "./components/TVProgram";
import Broadcast from "./components/Broadcast";

/**
 * Главный компонент приложения. Собирает все блоки интерфейса на одной странице.
 * @component
 */

export default function App() {
  const newsItems = [
    { icon: "🌐", text: "Путин упростил получение автомобильных номеров", href: "#" },
    { icon: "🇺🇦", text: "В команде Зеленского раскрыли план реформ", href: "#" },
    { icon: "🏖️", text: "«Турпомощь» прокомментировала гибель россиян", href: "#" },
  ];

  const rates = [
    { label: "USD MOEX", value: "63,52", change: "+0,09" },
    { label: "EUR MOEX", value: "70,86", change: "+0,14" },
    { label: "НЕФТЬ", value: "64,90", change: "+1,63%" },
  ];

  const menu = [
    { label: "Видео", href: "#" },
    { label: "Картинки", href: "#" },
    { label: "Новости", href: "#" },
    { label: "Карты", href: "#" },
    { label: "Маркет", href: "#" },
    { label: "Переводчик", href: "#" },
    { label: "Эфир", href: "#" },
  ];

  const popular = [
    { text: "Недвижимость — о сталинках", href: "#" },
    { text: "Маркет — люстры и светильники", href: "#" },
    { text: "Авто.ру — привод 4×4 до 500 000", href: "#" },
  ];

  const tv = [
    { time: "02:00", title: "THT. Best", channel: "THT International", href: "#" },
    { time: "02:15", title: "Джинглики", channel: "Карусель INT", href: "#" },
    { time: "02:25", title: "Наедине со всеми", channel: "Первый", href: "#" },
  ];

  const live = [
    { text: "Управление как искусство — Успех", href: "#" },
    { text: "Ночь. Мир в это время — earthTV", href: "#" },
    { text: "Андрей Возн… — Совершенно секретно", href: "#" },
  ];

  return (
    <div style={{ padding: 16 }}>
      <Header newsItems={newsItems} rates={rates} menuItems={menu} />
      <SearchBar />
      <Banner src="https://placehold.co/728x90?text=Баннер" href="#" />
      <div style={{ display: "flex", gap: 40, marginTop: 20 }}>
        <div>
          <Weather temp="+17°" morning="+17" day="+20" />
          <Popular items={popular} />
        </div>
        <div>
          <MapSection title="Карта Германии" subtitle="Расписания" />
          <TVProgram items={tv} />
          <Broadcast items={live} />
        </div>
      </div>
    </div>
  );
}