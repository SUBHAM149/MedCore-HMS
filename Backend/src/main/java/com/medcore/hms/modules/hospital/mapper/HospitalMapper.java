
package com.medcore.hms.modules.hospital.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.hospital.dto.response.HospitalResponse;
import com.medcore.hms.modules.hospital.entity.Hospital;

@Component
public class HospitalMapper {

    public HospitalResponse toResponse(Hospital hospital) {

        HospitalResponse response = new HospitalResponse();

        response.setId(hospital.getId());
        response.setName(hospital.getName());
        response.setCode(hospital.getCode());
        response.setEmail(hospital.getEmail());
        response.setPhoneNumber(hospital.getPhoneNumber());
        response.setAddress(hospital.getAddress());
        response.setCity(hospital.getCity());
        response.setState(hospital.getState());
        response.setCountry(hospital.getCountry());
        response.setPostalCode(hospital.getPostalCode());
        response.setWebsite(hospital.getWebsite());
        response.setStatus(hospital.getStatus());
        response.setCreatedAt(hospital.getCreatedAt());
        response.setUpdatedAt(hospital.getUpdatedAt());

        return response;
    }
}
