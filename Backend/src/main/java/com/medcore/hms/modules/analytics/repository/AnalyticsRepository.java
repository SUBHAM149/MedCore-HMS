
package com.medcore.hms.modules.analytics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.appointment.enums.AppointmentStatus;

@Repository
public interface AnalyticsRepository extends JpaRepository<Patient, Long> {

    @Query("SELECT COUNT(p) FROM Patient p")
    long countTotalPatients();

    @Query("SELECT COUNT(d) FROM Doctor d")
    long countTotalDoctors();

    @Query("SELECT COUNT(n) FROM Nurse n")
    long countTotalNurses();

    @Query("SELECT COUNT(a) FROM Appointment a")
    long countTotalAppointments();

    @Query("SELECT COUNT(a) FROM Appointment a WHERE a.status = :status")
    long countAppointmentsByStatus(
            @Param("status") AppointmentStatus status
    );
}
