import { Users, Calendar, Star } from "lucide-react";

export default function Stats() {
  return (
    <div className="flex gap-10 mt-10 flex-wrap">

      <div>
        <div className="flex items-center gap-2 text-white text-3xl font-bold">
          <Users size={28} />
          1000+
        </div>

        <p className="text-white/80">
          Verified Artists
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 text-white text-3xl font-bold">
          <Calendar size={28} />
          5000+
        </div>

        <p className="text-white/80">
          Events Completed
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 text-white text-3xl font-bold">
          <Star size={28} />
          4.9
        </div>

        <p className="text-white/80">
          Customer Rating
        </p>
      </div>

    </div>
  );
}