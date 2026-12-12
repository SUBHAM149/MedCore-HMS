
package com.medcore.hms.modules.doctor.service;

import java.util.List;

import com.medcore.hms.modules.doctor.dto.request.DoctorRequest;
import com.medcore.hms.modules.doctor.dto.response.DoctorResponse;
import com.medcore.hms.modules.doctor.enums.Specialization;

public interface DoctorService {

    DoctorResponse saveDoctor(DoctorRequest request);

    List<DoctorResponse> getAllDoctors();

    DoctorResponse getDoctorById(Long id);

    DoctorResponse updateDoctor(Long id, DoctorRequest request);

    void deleteDoctor(Long id);

    List<DoctorResponse> getDoctorsByDepartment(Long departmentId);

    List<DoctorResponse> getDoctorsByHospital(Long hospitalId);

    List<DoctorResponse> getDoctorsBySpecialization(
        Specialization specialization
    );

}
