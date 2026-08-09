"use client";

import { ReactNode } from "react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AdminLayout({
  children,
  title,
  subtitle,
}: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">

        {/* Sidebar */}

        <AdminSidebar />

        {/* Main Content */}

        <div className="flex min-h-screen flex-1 flex-col">

          <AdminHeader
            title={title}
            subtitle={subtitle}
          />

          <main className="flex-1 p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>

        </div>

      </div>
    </div>
  );
}