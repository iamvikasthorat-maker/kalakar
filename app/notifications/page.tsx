import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import NotificationHeader from "@/components/notification/NotificationHeader";
import NotificationList from "@/components/notification/NotificationList";

import { syncCurrentUser } from "@/lib/services/user";
import { getNotifications } from "@/lib/services/notification";

export default async function NotificationsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const notifications = await getNotifications(user.id);

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Stay updated with your latest activity"
    >
      <div className="space-y-8">

        <NotificationHeader
          total={notifications.length}
          unread={
            notifications.filter(
              (notification) => !notification.isRead
            ).length
          }
        />

        <NotificationList
          notifications={notifications}
        />

      </div>
    </DashboardLayout>
  );
}