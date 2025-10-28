/**
 * Блок погоды
 * @component
 * @param {Object} props
 * @param {string} props.temp - текущая температура
 * @param {string} props.morning - утром
 * @param {string} props.day - днём
 */

export default function Weather({ temp, morning, day }) {
  return (
    <section>
      <h3>Погода</h3>
      <p>
        {temp}, утром {morning}, днём {day}
      </p>
    </section>
  );
}