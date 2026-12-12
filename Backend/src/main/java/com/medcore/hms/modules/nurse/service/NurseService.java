
package com.medcore.hms.modules.nurse.service;

import java.util.List;

import com.medcore.hms.modules.nurse.dto.request.NurseRequest;
import com.medcore.hms.modules.nurse.dto.response.NurseResponse;

public interface NurseService {

    NurseResponse createNurse(NurseRequest request);

    NurseResponse getNurseById(Long id);

    NurseResponse getNurseByCode(String nurseCode);

    NurseResponse getNurseByUserId(Long userId);

    List<NurseResponse> getAllNurses();

    NurseResponse updateNurse(Long id, NurseRequest request);

    void deleteNurse(Long id);
}
