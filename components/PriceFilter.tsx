"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function PriceFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border p-3"
    >
      <option>All</option>
      <option>10000</option>
      <option>20000</option>
      <option>50000</option>
    </select>
  );
}