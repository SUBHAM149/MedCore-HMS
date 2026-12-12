
package com.medcore.hms.modules.notification.mapper;

import java.time.LocalDateTime;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.notification.dto.NotificationRequest;
import com.medcore.hms.modules.notification.dto.NotificationResponse;
import com.medcore.hms.modules.notification.entity.Notification;
import com.medcore.hms.modules.notification.enums.NotificationStatus;
import com.medcore.hms.modules.user.entity.User;

@Component
public class NotificationMapper {

    public Notification toEntity(
            NotificationRequest request, User user) {

        Notification notification = new Notification();

        notification.setUser(user);
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setStatus(NotificationStatus.UNREAD);
        notification.setSentAt(LocalDateTime.now());

        return notification;
    }

    public NotificationResponse toResponse(Notification notification) {

        NotificationResponse response = new NotificationResponse();

        response.setId(notification.getId());
        response.setUserId(notification.getUser().getId());
        response.setTitle(notification.getTitle());
        response.setMessage(notification.getMessage());
        response.setType(notification.getType());
        response.setStatus(notification.getStatus());
        response.setSentAt(notification.getSentAt());
        response.setReadAt(notification.getReadAt());
        response.setCreatedAt(notification.getCreatedAt());

        User user = notification.getUser();

        if (user != null) {
            response.setUserName(
                    user.getFirstName() + " " + user.getLastName());
        }

        return response;
    }
}
