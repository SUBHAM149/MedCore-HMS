
package com.medcore.hms.modules.user.service;

import java.util.List;

import com.medcore.hms.modules.user.dto.request.UserRequest;
import com.medcore.hms.modules.user.dto.response.UserResponse;

public interface UserService {

    UserResponse createUser(UserRequest request);

    UserResponse getUserById(Long id);

    List<UserResponse> getAllUsers();

    UserResponse updateUser(Long id, UserRequest request);

    void deleteUser(Long id);
}
