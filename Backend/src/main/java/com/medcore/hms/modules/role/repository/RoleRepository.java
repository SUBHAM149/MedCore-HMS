
package com.medcore.hms.modules.role.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.role.entity.Role;
import com.medcore.hms.modules.role.enums.RoleName;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByName(RoleName name);

    boolean existsByName(RoleName name);

    boolean existsByNameAndIdNot(RoleName name, Long id);
}
