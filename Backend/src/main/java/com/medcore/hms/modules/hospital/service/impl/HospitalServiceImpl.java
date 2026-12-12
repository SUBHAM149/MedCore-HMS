
package com.medcore.hms.modules.hospital.service.impl;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.exception.DuplicateResourceException;
import com.medcore.hms.exception.ResourceNotFoundException;
import com.medcore.hms.modules.hospital.dto.request.HospitalRequest;
import com.medcore.hms.modules.hospital.dto.response.HospitalResponse;
import com.medcore.hms.modules.hospital.entity.Hospital;
import com.medcore.hms.modules.hospital.mapper.HospitalMapper;
import com.medcore.hms.modules.hospital.repository.HospitalRepository;
import com.medcore.hms.modules.hospital.service.HospitalService;

@Service
@Transactional
public class HospitalServiceImpl implements HospitalService {

    private final HospitalRepository hospitalRepository;
    private final HospitalMapper hospitalMapper;

    public HospitalServiceImpl(
            HospitalRepository hospitalRepository,
            HospitalMapper hospitalMapper) {

        this.hospitalRepository = hospitalRepository;
        this.hospitalMapper = hospitalMapper;
    }

    @Override
    public HospitalResponse createHospital(HospitalRequest request) {

        String code = request.getCode().trim().toUpperCase(Locale.ROOT);
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if (hospitalRepository.existsByCode(code)) {
            throw new DuplicateResourceException(
                    "Hospital code already exists: " + code);
        }

        if (hospitalRepository.existsByEmail(email)) {
            throw new DuplicateResourceException(
                    "Hospital email already exists: " + email);
        }

        Hospital hospital = new Hospital();

        copyRequestToEntity(request, hospital);

        hospital.setCode(code);
        hospital.setEmail(email);
        hospital.setStatus(Status.ACTIVE);

        Hospital savedHospital = hospitalRepository.save(hospital);

        return hospitalMapper.toResponse(savedHospital);
    }

    @Override
    @Transactional(readOnly = true)
    public HospitalResponse getHospitalById(Long id) {

        Hospital hospital = findHospitalById(id);

        return hospitalMapper.toResponse(hospital);
    }

    @Override
    @Transactional(readOnly = true)
    public List<HospitalResponse> getAllHospitals() {

        return hospitalRepository.findAll()
                .stream()
                .map(hospitalMapper::toResponse)
                .toList();
    }

    @Override
    public HospitalResponse updateHospital(
            Long id, HospitalRequest request) {

        Hospital hospital = findHospitalById(id);

        String code = request.getCode().trim().toUpperCase(Locale.ROOT);
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if (hospitalRepository.existsByCodeAndIdNot(code, id)) {
            throw new DuplicateResourceException(
                    "Hospital code already exists: " + code);
        }

        if (hospitalRepository.existsByEmailAndIdNot(email, id)) {
            throw new DuplicateResourceException(
                    "Hospital email already exists: " + email);
        }

        copyRequestToEntity(request, hospital);

        hospital.setCode(code);
        hospital.setEmail(email);

        Hospital updatedHospital = hospitalRepository.save(hospital);

        return hospitalMapper.toResponse(updatedHospital);
    }

    @Override
    public void deleteHospital(Long id) {

        Hospital hospital = findHospitalById(id);

        hospital.setStatus(Status.INACTIVE);

        hospitalRepository.save(hospital);
    }

    private Hospital findHospitalById(Long id) {

        return hospitalRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Hospital not found with ID: " + id));
    }

    private void copyRequestToEntity(
            HospitalRequest request, Hospital hospital) {

        hospital.setName(request.getName().trim());
        hospital.setPhoneNumber(request.getPhoneNumber().trim());
        hospital.setAddress(request.getAddress().trim());
        hospital.setCity(request.getCity().trim());
        hospital.setState(request.getState().trim());
        hospital.setCountry(request.getCountry().trim());
        hospital.setPostalCode(request.getPostalCode());
        hospital.setWebsite(request.getWebsite());
    }
}
