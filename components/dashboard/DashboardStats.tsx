"use client";

import { motion } from "framer-motion";
import DashboardCard from "./DashboardCard";

interface DashboardStatsProps {
  totalBookings: number;
  completedBookings: number;
  totalEarnings: number;
  averageRating: number;
  totalReviews: number;
  profileCompletion: number;
}

export default function DashboardStats({
  totalBookings,
  completedBookings,
  totalEarnings,
  averageRating,
  totalReviews,
  profileCompletion,
}: DashboardStatsProps) {
  const cards = [
    {
      title: "Total Bookings",
      value: totalBookings,
      subtitle: "All Bookings",
      color: "indigo",
      icon: "📅",
    },
    {
      title: "Completed Events",
      value: completedBookings,
      subtitle: "Successfully Finished",
      color: "emerald",
      icon: "✅",
    },
    {
      title: "Total Earnings",
      value: `₹${totalEarnings.toLocaleString()}`,
      subtitle: "Lifetime Earnings",
      color: "amber",
      icon: "💰",
    },
    {
      title: "Average Rating",
      value: averageRating.toFixed(1),
      subtitle: `${totalReviews} Reviews`,
      color: "rose",
      icon: "⭐",
    },
    {
      title: "Profile Completion",
      value: `${profileCompletion}%`,
      subtitle: "Artist Profile",
      color: "indigo",
      icon: "👤",
    },
  ];

  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * 0.08,
          }}
          whileHover={{
            y: -4,
            scale: 1.02,
          }}
        >
          <DashboardCard
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            icon={
              <span className="text-3xl" role="img" aria-hidden="true">
                {card.icon}
              </span>
            }
            color={card.color as any}
          />
        </motion.div>
      ))}
    </section>
  );
}