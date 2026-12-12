
package com.medcore.hms.modules.notification.service;

import java.util.List;

import com.medcore.hms.modules.notification.dto.NotificationRequest;
import com.medcore.hms.modules.notification.dto.NotificationResponse;

public interface NotificationService {

    NotificationResponse createNotification(NotificationRequest request);

    NotificationResponse getNotificationById(Long id);

    List<NotificationResponse> getAllNotifications();

    List<NotificationResponse> getNotificationsByUser(Long userId);

    List<NotificationResponse> getUnreadNotifications(Long userId);

    long countUnreadNotifications(Long userId);

    NotificationResponse markAsRead(Long id);

    NotificationResponse archiveNotification(Long id);

    void deleteNotification(Long id);
}
