"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const cities = [
  "All",
  "Mumbai",
  "Delhi",
  "Pune",
  "Bangalore",
];

export default function CityFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border p-3"
    >
      {cities.map((city) => (
        <option key={city}>
          {city}
        </option>
      ))}
    </select>
  );
}