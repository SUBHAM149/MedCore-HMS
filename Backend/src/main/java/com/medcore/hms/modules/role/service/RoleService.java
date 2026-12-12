
package com.medcore.hms.modules.role.service;

import java.util.List;

import com.medcore.hms.modules.role.dto.request.RoleRequest;
import com.medcore.hms.modules.role.dto.response.RoleResponse;

public interface RoleService {

    RoleResponse createRole(RoleRequest request);

    RoleResponse getRoleById(Long id);

    List<RoleResponse> getAllRoles();

    RoleResponse updateRole(Long id, RoleRequest request);

    void deleteRole(Long id);
}
