
package com.medcore.hms.modules.role.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.role.dto.response.RoleResponse;
import com.medcore.hms.modules.role.entity.Role;

@Component
public class RoleMapper {

    public RoleResponse toResponse(Role role) {

        RoleResponse response = new RoleResponse();

        response.setId(role.getId());
        response.setName(role.getName());
        response.setDescription(role.getDescription());
        response.setStatus(role.getStatus());
        response.setCreatedAt(role.getCreatedAt());
        response.setUpdatedAt(role.getUpdatedAt());

        return response;
    }
}
