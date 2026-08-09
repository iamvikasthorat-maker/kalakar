import {
  Users,
  User,
  Shield,
  UserCheck,
  UserX,
} from "lucide-react";

interface Props {
  stats: {
    totalUsers: number;
    customers: number;
    artists: number;
    admins: number;
    blockedUsers: number;
  };
}

function Card({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function AdminUserStats({
  stats,
}: Props) {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

      <Card
        title="Total Users"
        value={stats.totalUsers}
        icon={<Users className="text-white" size={26} />}
        color="bg-indigo-600"
      />

      <Card
        title="Customers"
        value={stats.customers}
        icon={<User className="text-white" size={26} />}
        color="bg-blue-600"
      />

      <Card
        title="Artists"
        value={stats.artists}
        icon={<UserCheck className="text-white" size={26} />}
        color="bg-emerald-600"
      />

      <Card
        title="Admins"
        value={stats.admins}
        icon={<Shield className="text-white" size={26} />}
        color="bg-purple-600"
      />

      <Card
        title="Blocked"
        value={stats.blockedUsers}
        icon={<UserX className="text-white" size={26} />}
        color="bg-red-600"
      />

    </section>
  );
}