
package com.medcore.hms.modules.patient.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.patient.dto.request.PatientRequest;
import com.medcore.hms.modules.patient.dto.response.PatientResponse;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.user.entity.User;

@Component
public class PatientMapper {

    public Patient toEntity(PatientRequest request, User user) {

        Patient patient = new Patient();

        patient.setUser(user);
        patient.setPatientCode(request.getPatientCode());

        patient.setFirstName(request.getFirstName());
        patient.setLastName(request.getLastName());
        patient.setEmail(request.getEmail());
        patient.setPhoneNumber(request.getPhoneNumber());

        patient.setDateOfBirth(request.getDateOfBirth());
        patient.setGender(request.getGender());
        patient.setBloodGroup(request.getBloodGroup());
        patient.setAddress(request.getAddress());
        patient.setEmergencyContact(request.getEmergencyContact());
        patient.setEmergencyContactName(request.getEmergencyContactName());
        patient.setAllergies(request.getAllergies());
        patient.setMedicalHistory(request.getMedicalHistory());

        return patient;
    }

    public PatientResponse toResponse(Patient patient) {

        PatientResponse response = new PatientResponse();

        response.setId(patient.getId());
        response.setUserId(patient.getUser().getId());
        response.setPatientCode(patient.getPatientCode());

        response.setFirstName(patient.getFirstName());
        response.setLastName(patient.getLastName());
        response.setEmail(patient.getEmail());
        response.setPhoneNumber(patient.getPhoneNumber());

        response.setDateOfBirth(patient.getDateOfBirth());
        response.setGender(patient.getGender());
        response.setBloodGroup(patient.getBloodGroup());
        response.setAddress(patient.getAddress());
        response.setEmergencyContact(patient.getEmergencyContact());
        response.setEmergencyContactName(patient.getEmergencyContactName());
        response.setAllergies(patient.getAllergies());
        response.setMedicalHistory(patient.getMedicalHistory());

        return response;
    }
}
