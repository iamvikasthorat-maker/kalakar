"use client";

import { useMemo, useState } from "react";
import UserDetailsModal from "./UserDetailsModal";

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string;
  isBlocked: boolean;
  createdAt?: Date | string;

  artist: {
    stageName: string | null;
    category?: {
      name: string;
    } | null;
  } | null;

  _count?: {
    bookings: number;
    reviews: number;
    notifications: number;
  };
}

interface Props {
  users: User[];
}

export default function UsersTable({
  users,
}: Props) {
  const [search, setSearch] = useState("");

  const [role, setRole] = useState("ALL");

  const [status, setStatus] = useState("ALL");

  const [selectedUser, setSelectedUser] =
    useState<User | null>(null);

  const [openModal, setOpenModal] =
    useState(false);

  function handleView(user: User) {
    setSelectedUser(user);
    setOpenModal(true);
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const q = search.toLowerCase();

      const matchesSearch =
        (user.name ?? "")
          .toLowerCase()
          .includes(q) ||
        user.email
          .toLowerCase()
          .includes(q) ||
        (user.artist?.stageName ?? "")
          .toLowerCase()
          .includes(q);

      const matchesRole =
        role === "ALL" ||
        user.role === role;

      const matchesStatus =
        status === "ALL" ||
        (status === "ACTIVE" &&
          !user.isBlocked) ||
        (status === "BLOCKED" &&
          user.isBlocked);

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    });
  }, [users, search, role, status]);

  return (
    <>
      <div className="space-y-6">

        {/* Filters */}

        <div className="grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-3">

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="rounded-xl border px-4 py-3 outline-none focus:border-indigo-500"
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
            className="rounded-xl border px-4 py-3"
          >
            <option value="ALL">All Roles</option>
            <option value="CUSTOMER">Customer</option>
            <option value="ARTIST">Artist</option>
            <option value="ADMIN">Admin</option>
          </select>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="rounded-xl border px-4 py-3"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="BLOCKED">Blocked</option>
          </select>

        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-2xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-slate-50">

              <tr>
                <th className="px-6 py-4 text-left">
                  User
                </th>

                <th className="px-6 py-4 text-left">
                  Artist
                </th>

                <th className="px-6 py-4 text-left">
                  Role
                </th>

                <th className="px-6 py-4 text-left">
                  Status
                </th>

                <th className="px-6 py-4 text-left">
                  Actions
                </th>
              </tr>

            </thead>

            <tbody>

              {filteredUsers.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="py-16 text-center text-slate-500"
                  >
                    No users found.
                  </td>

                </tr>

              ) : (

                filteredUsers.map((user) => (

                  <tr
                    key={user.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="px-6 py-4">

                      <p className="font-semibold">
                        {user.name ?? "-"}
                      </p>

                      <p className="text-sm text-slate-500">
                        {user.email}
                      </p>

                    </td>

                    <td className="px-6 py-4">
                      {user.artist?.stageName ?? "-"}
                    </td>

                    <td className="px-6 py-4">

                      <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                        {user.role}
                      </span>

                    </td>

                    <td className="px-6 py-4">

                      {user.isBlocked ? (

                        <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                          Blocked
                        </span>

                      ) : (

                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                          Active
                        </span>

                      )}

                    </td>

                    <td className="px-6 py-4">

                      <button
                        onClick={() =>
                          handleView(user)
                        }
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                      >
                        View
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <UserDetailsModal
        user={selectedUser}
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setSelectedUser(null);
        }}
      />
    </>
  );
}