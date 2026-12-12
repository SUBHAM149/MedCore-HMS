
package com.medcore.hms.modules.receptionist.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.receptionist.dto.request.ReceptionistRequest;
import com.medcore.hms.modules.receptionist.dto.response.ReceptionistResponse;
import com.medcore.hms.modules.receptionist.entity.Receptionist;
import com.medcore.hms.modules.user.entity.User;

@Component
public class ReceptionistMapper {

    public Receptionist toEntity(
            ReceptionistRequest request, User user) {

        Receptionist receptionist = new Receptionist();

        receptionist.setUser(user);
        receptionist.setReceptionistCode(request.getReceptionistCode());
        receptionist.setQualification(request.getQualification());
        receptionist.setJoiningDate(request.getJoiningDate());
        receptionist.setShift(request.getShift());
        receptionist.setDeskNumber(request.getDeskNumber());
        receptionist.setDepartmentName(request.getDepartmentName());

        return receptionist;
    }

    public ReceptionistResponse toResponse(Receptionist receptionist) {

        ReceptionistResponse response = new ReceptionistResponse();

        response.setId(receptionist.getId());
        response.setUserId(receptionist.getUser().getId());
        response.setReceptionistCode(receptionist.getReceptionistCode());
        response.setFirstName(receptionist.getUser().getFirstName());
        response.setLastName(receptionist.getUser().getLastName());
        response.setEmail(receptionist.getUser().getEmail());
        response.setPhoneNumber(receptionist.getUser().getPhoneNumber());
        response.setQualification(receptionist.getQualification());
        response.setJoiningDate(receptionist.getJoiningDate());
        response.setShift(receptionist.getShift());
        response.setDeskNumber(receptionist.getDeskNumber());
        response.setDepartmentName(receptionist.getDepartmentName());

        return response;
    }
}
