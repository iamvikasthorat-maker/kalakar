"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const categories = [
  "All",
  "Singer",
  "DJ",
  "Band",
  "Magician",
  "Comedian",
];

export default function CategoryFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border p-3"
    >
      {categories.map((category) => (
        <option key={category}>
          {category}
        </option>
      ))}
    </select>
  );
}