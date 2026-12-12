
package com.medcore.hms.modules.notification.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.notification.entity.Notification;
import com.medcore.hms.modules.notification.enums.NotificationStatus;
import com.medcore.hms.modules.notification.enums.NotificationType;
import com.medcore.hms.modules.notification.repository.NotificationRepository;
import com.medcore.hms.modules.role.enums.RoleName;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.repository.UserRepository;

@Service
public class AdminNotificationService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public AdminNotificationService(
            UserRepository userRepository,
            NotificationRepository notificationRepository) {
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public void sendNotification(
            String title,
            String message,
            NotificationType type) {

        User admin = userRepository
                .findFirstByRole_NameOrderByIdAsc(RoleName.SUPER_ADMIN)
                .or(() -> userRepository
                        .findFirstByRole_NameOrderByIdAsc(RoleName.HOSPITAL_ADMIN))
                .orElseThrow(() -> new IllegalStateException(
                        "No SUPER_ADMIN or HOSPITAL_ADMIN account found."));

        Notification notification = new Notification();
        notification.setUser(admin);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setStatus(NotificationStatus.UNREAD);
        notification.setSentAt(LocalDateTime.now());

        System.out.println("NOTIFICATION TYPE RECEIVED: " + type);
        System.out.println("NOTIFICATION TYPE BEFORE SAVE: " + notification.getType());
        
        notificationRepository.save(notification);
    }
}
