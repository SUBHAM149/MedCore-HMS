
package com.medcore.hms.modules.nurse.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.nurse.dto.request.NurseRequest;
import com.medcore.hms.modules.nurse.dto.response.NurseResponse;
import com.medcore.hms.modules.nurse.entity.Nurse;
import com.medcore.hms.modules.user.entity.User;

@Component
public class NurseMapper {

    public Nurse toEntity(NurseRequest request, User user) {

        Nurse nurse = new Nurse();

        nurse.setUser(user);
        nurse.setNurseCode(request.getNurseCode());
        nurse.setQualification(request.getQualification());
        nurse.setSpecialization(request.getSpecialization());
        nurse.setExperienceYears(request.getExperienceYears());
        nurse.setJoiningDate(request.getJoiningDate());
        nurse.setShift(request.getShift());
        nurse.setDepartmentName(request.getDepartmentName());

        return nurse;
    }

    public NurseResponse toResponse(Nurse nurse) {

        NurseResponse response = new NurseResponse();

        response.setId(nurse.getId());
        response.setUserId(nurse.getUser().getId());
        response.setNurseCode(nurse.getNurseCode());
        response.setFirstName(nurse.getUser().getFirstName());
        response.setLastName(nurse.getUser().getLastName());
        response.setEmail(nurse.getUser().getEmail());
        response.setPhoneNumber(nurse.getUser().getPhoneNumber());
        response.setQualification(nurse.getQualification());
        response.setSpecialization(nurse.getSpecialization());
        response.setExperienceYears(nurse.getExperienceYears());
        response.setJoiningDate(nurse.getJoiningDate());
        response.setShift(nurse.getShift());
        response.setDepartmentName(nurse.getDepartmentName());

        return response;
    }
}
