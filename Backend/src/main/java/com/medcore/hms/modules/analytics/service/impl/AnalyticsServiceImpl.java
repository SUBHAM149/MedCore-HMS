
package com.medcore.hms.modules.analytics.service.impl;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.medcore.hms.modules.analytics.dto.response.AnalyticsDashboardResponse;
import com.medcore.hms.modules.analytics.repository.AnalyticsRepository;
import com.medcore.hms.modules.analytics.service.AnalyticsService;
import com.medcore.hms.modules.appointment.enums.AppointmentStatus;

@Service
public class AnalyticsServiceImpl implements AnalyticsService {

    private final AnalyticsRepository analyticsRepository;

    public AnalyticsServiceImpl(AnalyticsRepository analyticsRepository) {
        this.analyticsRepository = analyticsRepository;
    }

    @Override
    public AnalyticsDashboardResponse getDashboardAnalytics() {

        AnalyticsDashboardResponse response =
                new AnalyticsDashboardResponse();

        response.setTotalPatients(
                analyticsRepository.countTotalPatients()
        );

        response.setTotalDoctors(
                analyticsRepository.countTotalDoctors()
        );

        response.setTotalNurses(
                analyticsRepository.countTotalNurses()
        );

        // Appointment Statistics
        response.setTotalAppointments(
                analyticsRepository.countTotalAppointments()
        );

        long scheduled = analyticsRepository.countAppointmentsByStatus(
                AppointmentStatus.SCHEDULED
        );

        long completed = analyticsRepository.countAppointmentsByStatus(
                AppointmentStatus.COMPLETED
        );

        long cancelled = analyticsRepository.countAppointmentsByStatus(
                AppointmentStatus.CANCELLED
        );

        response.setPendingAppointments(scheduled);
        response.setCompletedAppointments(completed);
        response.setCancelledAppointments(cancelled);

        // Revenue will be connected separately.
        response.setTotalRevenue(BigDecimal.ZERO);

        return response;
    }
}
