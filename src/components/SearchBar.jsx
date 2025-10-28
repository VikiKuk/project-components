import React from "react";

/**
 * Поисковая строка с кнопкой "Найти"
 * @component
 * @param {Object} props
 * @param {string} [props.placeholder="Найдётся всё"]
 * @param {string} [props.buttonText="Найти"]
 * @param {(value: string) => void} [props.onSearch]
 */

export default function SearchBar({
  placeholder = "Найдётся всё",
  buttonText = "Найти",
  onSearch,
}) {
  const [value, setValue] = React.useState("");

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
      <button onClick={() => onSearch && onSearch(value)}>{buttonText}</button>
    </div>
  );
}