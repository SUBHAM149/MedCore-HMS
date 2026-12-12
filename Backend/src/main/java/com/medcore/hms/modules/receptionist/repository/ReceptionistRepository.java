
package com.medcore.hms.modules.receptionist.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.receptionist.entity.Receptionist;

@Repository
public interface ReceptionistRepository
        extends JpaRepository<Receptionist, Long> {

    Optional<Receptionist> findByReceptionistCode(String receptionistCode);

    Optional<Receptionist> findByUserId(Long userId);

    boolean existsByReceptionistCode(String receptionistCode);

    boolean existsByUserId(Long userId);
}
