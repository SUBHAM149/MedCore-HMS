
package com.medcore.hms.modules.notification.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.notification.entity.Notification;
import com.medcore.hms.modules.notification.enums.NotificationStatus;

@Repository
public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByUserId(Long userId);

    List<Notification> findByUserIdAndStatus(
            Long userId, NotificationStatus status);

    long countByUserIdAndStatus(
            Long userId, NotificationStatus status);

    List<Notification> findAllByOrderByCreatedAtDesc();
}
