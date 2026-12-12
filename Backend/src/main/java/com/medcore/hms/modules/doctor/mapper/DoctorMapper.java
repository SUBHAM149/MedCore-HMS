
package com.medcore.hms.modules.doctor.mapper;

import com.medcore.hms.modules.doctor.dto.response.DoctorResponse;
import com.medcore.hms.modules.doctor.entity.Doctor;

public class DoctorMapper {

    private DoctorMapper() {
    }

    public static DoctorResponse toResponse(Doctor doctor) {

        DoctorResponse response = new DoctorResponse();

        response.setId(doctor.getId());
        response.setDoctorCode(doctor.getDoctorCode());
        response.setFirstName(doctor.getFirstName());
        response.setLastName(doctor.getLastName());

        response.setFullName(
            doctor.getFirstName() + " " + doctor.getLastName()
        );

        response.setEmail(doctor.getEmail());
        response.setPhoneNumber(doctor.getPhoneNumber());
        response.setGender(doctor.getGender());
        response.setQualification(doctor.getQualification());
        response.setSpecialization(doctor.getSpecialization());
        response.setYearsOfExperience(doctor.getYearsOfExperience());
        response.setConsultationFee(doctor.getConsultationFee());
        response.setIsActive(doctor.getIsActive());

        // Hospital Details
        if (doctor.getHospital() != null) {
            response.setHospitalId(doctor.getHospital().getId());
            response.setHospitalName(doctor.getHospital().getName());
        }

        // Department Details
        if (doctor.getDepartment() != null) {
            response.setDepartmentId(doctor.getDepartment().getId());
            response.setDepartmentName(doctor.getDepartment().getName());
        }

        response.setCreatedAt(doctor.getCreatedAt());
        response.setUpdatedAt(doctor.getUpdatedAt());

        return response;
    }
}
