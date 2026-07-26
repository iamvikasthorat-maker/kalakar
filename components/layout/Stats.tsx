import { CalendarCheck, ShieldCheck, Star } from "lucide-react";

const stats = [
  { value: "1000+", label: "Verified Artists", Icon: ShieldCheck },
  { value: "5000+", label: "Events Completed", Icon: CalendarCheck },
  { value: "4.8", label: "Customer Rating", Icon: Star },
];

export default function Stats() {
  return (
    <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 sm:gap-5">
      {stats.map(({ value, label, Icon }) => (
        <div key={label} className="flex items-center gap-2">
          <span className="hidden rounded-full bg-white/10 p-2 text-amber-300 sm:block">
            <Icon size={16} />
          </span>
          <div>
            <p className="text-base font-extrabold text-amber-300 sm:text-lg">{value}</p>
            <p className="text-[10px] leading-3 text-white/70 sm:text-xs">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
