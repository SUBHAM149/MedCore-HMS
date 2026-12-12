
package com.medcore.hms.modules.appointment.service;

import java.time.LocalDate;
import java.util.List;

import com.medcore.hms.modules.appointment.dto.request.AppointmentRequest;
import com.medcore.hms.modules.appointment.dto.response.AppointmentResponse;
import com.medcore.hms.modules.appointment.enums.AppointmentStatus;

public interface AppointmentService {

    AppointmentResponse create(AppointmentRequest request);

    AppointmentResponse getById(Long id);

    List<AppointmentResponse> getAll();

    List<AppointmentResponse> getByPatientId(Long patientId);

    List<AppointmentResponse> getByDoctorId(Long doctorId);

    List<AppointmentResponse> getByDate(LocalDate date);

    List<AppointmentResponse> getByStatus(AppointmentStatus status);

    AppointmentResponse update(Long id, AppointmentRequest request);

    AppointmentResponse updateStatus(Long id, AppointmentStatus status);

    void delete(Long id);
}
