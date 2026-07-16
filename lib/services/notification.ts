import { prisma } from "@/lib/prisma";
import { NotificationType } from "@prisma/client";

/**
 * Create a notification
 */
export async function createNotification({
  userId,
  bookingId,
  type,
  title,
  message,
}: {
  userId: string;
  bookingId?: string;
  type: NotificationType;
  title: string;
  message: string;
}) {
  return prisma.notification.create({
    data: {
      userId,
      bookingId,
      type,
      title,
      message,
    },
  });
}

/**
 * Get all notifications for a user
 */
export async function getNotifications(userId: string) {
  return prisma.notification.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

/**
 * Get unread notification count
 */
export async function getUnreadNotificationCount(userId: string) {
  return prisma.notification.count({
    where: {
      userId,
      isRead: false,
    },
  });
}

/**
 * Mark one notification as read
 */
export async function markNotificationAsRead(notificationId: string) {
  return prisma.notification.update({
    where: {
      id: notificationId,
    },
    data: {
      isRead: true,
    },
  });
}

/**
 * Mark all notifications as read
 */
export async function markAllNotificationsAsRead(userId: string) {
  return prisma.notification.updateMany({
    where: {
      userId,
      isRead: false,
    },
    data: {
      isRead: true,
    },
  });
}

/**
 * Delete a notification
 */
export async function deleteNotification(notificationId: string) {
  return prisma.notification.delete({
    where: {
      id: notificationId,
    },
  });
}