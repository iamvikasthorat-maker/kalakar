import {
  Search,
  UserCheck,
  CalendarDays,
  PartyPopper,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search",
    desc: "Browse artists by category, city or event type.",
  },
  {
    icon: UserCheck,
    title: "Choose",
    desc: "Compare profiles, ratings and reviews before booking.",
  },
  {
    icon: CalendarDays,
    title: "Book",
    desc: "Select your event date and send a booking request.",
  },
  {
    icon: PartyPopper,
    title: "Celebrate",
    desc: "Enjoy an amazing performance at your event.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="text-center p-8 rounded-2xl border hover:shadow-xl transition"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center mb-6">
                  <Icon size={30} />
                </div>

                <div className="text-lg font-bold mb-2">
                  {index + 1}. {step.title}
                </div>

                <p className="text-gray-600">
                  {step.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}