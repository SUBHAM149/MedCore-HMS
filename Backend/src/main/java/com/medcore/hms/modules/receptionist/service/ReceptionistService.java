
package com.medcore.hms.modules.receptionist.service;

import java.util.List;

import com.medcore.hms.modules.receptionist.dto.request.ReceptionistRequest;
import com.medcore.hms.modules.receptionist.dto.response.ReceptionistResponse;

public interface ReceptionistService {

    ReceptionistResponse createReceptionist(ReceptionistRequest request);

    ReceptionistResponse getReceptionistById(Long id);

    ReceptionistResponse getReceptionistByCode(String receptionistCode);

    ReceptionistResponse getReceptionistByUserId(Long userId);

    List<ReceptionistResponse> getAllReceptionists();

    ReceptionistResponse updateReceptionist(
            Long id, ReceptionistRequest request);

    void deleteReceptionist(Long id);
}
