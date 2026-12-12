
package com.medcore.hms.modules.appointment.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.appointment.dto.request.AppointmentRequest;
import com.medcore.hms.modules.appointment.dto.response.AppointmentResponse;
import com.medcore.hms.modules.appointment.entity.Appointment;
import com.medcore.hms.modules.appointment.enums.AppointmentStatus;

@Component
public class AppointmentMapper {

    public Appointment toEntity(AppointmentRequest request) {

        Appointment appointment = new Appointment();

        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setReason(request.getReason());
        appointment.setNotes(request.getNotes());

        appointment.setStatus(
                request.getStatus() == null
                        ? AppointmentStatus.SCHEDULED
                        : request.getStatus()
        );

        return appointment;
    }

    public AppointmentResponse toResponse(Appointment appointment) {

        AppointmentResponse response = new AppointmentResponse();

        response.setId(appointment.getId());

        // Patient details
        response.setPatientId(appointment.getPatient().getId());
        response.setPatientCode(
                appointment.getPatient().getPatientCode()
        );

        String patientName =
                appointment.getPatient().getUser().getFirstName()
                + " "
                + appointment.getPatient().getUser().getLastName();

        response.setPatientName(patientName);

        // Doctor details - your Doctor entity stores these directly
        response.setDoctorId(appointment.getDoctor().getId());

        String doctorName =
                appointment.getDoctor().getFirstName()
                + " "
                + appointment.getDoctor().getLastName();

        response.setDoctorName(doctorName);

        // Appointment details
        response.setAppointmentDate(
                appointment.getAppointmentDate()
        );

        response.setAppointmentTime(
                appointment.getAppointmentTime()
        );

        response.setReason(appointment.getReason());
        response.setNotes(appointment.getNotes());
        response.setStatus(appointment.getStatus());
        response.setCreatedAt(appointment.getCreatedAt());

        return response;
    }
}
