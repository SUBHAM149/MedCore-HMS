
package com.medcore.hms.modules.receptionist.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.receptionist.dto.request.ReceptionistRequest;
import com.medcore.hms.modules.receptionist.dto.response.ReceptionistResponse;
import com.medcore.hms.modules.receptionist.entity.Receptionist;
import com.medcore.hms.modules.receptionist.mapper.ReceptionistMapper;
import com.medcore.hms.modules.receptionist.repository.ReceptionistRepository;
import com.medcore.hms.modules.receptionist.service.ReceptionistService;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.repository.UserRepository;

@Service
@Transactional
public class ReceptionistServiceImpl implements ReceptionistService {

    private final ReceptionistRepository receptionistRepository;
    private final UserRepository userRepository;
    private final ReceptionistMapper receptionistMapper;

    public ReceptionistServiceImpl(
            ReceptionistRepository receptionistRepository,
            UserRepository userRepository,
            ReceptionistMapper receptionistMapper) {

        this.receptionistRepository = receptionistRepository;
        this.userRepository = userRepository;
        this.receptionistMapper = receptionistMapper;
    }

    @Override
    public ReceptionistResponse createReceptionist(
            ReceptionistRequest request) {

        if (receptionistRepository.existsByReceptionistCode(
                request.getReceptionistCode())) {
            throw new IllegalArgumentException(
                    "Receptionist code already exists");
        }

        if (receptionistRepository.existsByUserId(request.getUserId())) {
            throw new IllegalArgumentException(
                    "User is already registered as a receptionist");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        Receptionist receptionist =
                receptionistMapper.toEntity(request, user);

        return receptionistMapper.toResponse(
                receptionistRepository.save(receptionist));
    }

    @Override
    @Transactional(readOnly = true)
    public ReceptionistResponse getReceptionistById(Long id) {

        Receptionist receptionist = receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Receptionist not found"));

        return receptionistMapper.toResponse(receptionist);
    }

    @Override
    @Transactional(readOnly = true)
    public ReceptionistResponse getReceptionistByCode(
            String receptionistCode) {

        Receptionist receptionist =
                receptionistRepository.findByReceptionistCode(receptionistCode)
                .orElseThrow(() ->
                        new IllegalArgumentException("Receptionist not found"));

        return receptionistMapper.toResponse(receptionist);
    }

    @Override
    @Transactional(readOnly = true)
    public ReceptionistResponse getReceptionistByUserId(Long userId) {

        Receptionist receptionist = receptionistRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Receptionist not found"));

        return receptionistMapper.toResponse(receptionist);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReceptionistResponse> getAllReceptionists() {

        return receptionistRepository.findAll()
                .stream()
                .map(receptionistMapper::toResponse)
                .toList();
    }

    @Override
    public ReceptionistResponse updateReceptionist(
            Long id, ReceptionistRequest request) {

        Receptionist receptionist = receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Receptionist not found"));

        if (request.getReceptionistCode() != null
                && !request.getReceptionistCode()
                        .equals(receptionist.getReceptionistCode())
                && receptionistRepository.existsByReceptionistCode(
                        request.getReceptionistCode())) {

            throw new IllegalArgumentException(
                    "Receptionist code already exists");
        }

        if (request.getUserId() != null
                && !request.getUserId().equals(
                        receptionist.getUser().getId())) {

            if (receptionistRepository.existsByUserId(request.getUserId())) {
                throw new IllegalArgumentException(
                        "User is already registered as a receptionist");
            }

            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() ->
                            new IllegalArgumentException("User not found"));

            receptionist.setUser(user);
        }

        if (request.getReceptionistCode() != null) {
            receptionist.setReceptionistCode(
                    request.getReceptionistCode());
        }

        receptionist.setQualification(request.getQualification());
        receptionist.setJoiningDate(request.getJoiningDate());
        receptionist.setShift(request.getShift());
        receptionist.setDeskNumber(request.getDeskNumber());
        receptionist.setDepartmentName(request.getDepartmentName());

        return receptionistMapper.toResponse(
                receptionistRepository.save(receptionist));
    }

    @Override
    public void deleteReceptionist(Long id) {

        Receptionist receptionist = receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Receptionist not found"));

        receptionistRepository.delete(receptionist);
    }
}
