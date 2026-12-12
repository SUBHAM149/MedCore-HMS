
package com.medcore.hms.modules.room.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.room.entity.Room;
import com.medcore.hms.modules.room.enums.RoomType;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    Optional<Room> findByRoomNumber(String roomNumber);

    boolean existsByRoomNumber(String roomNumber);

    boolean existsByRoomNumberAndIdNot(String roomNumber, Long id);

    List<Room> findByRoomType(RoomType roomType);

    List<Room> findByStatus(Status status);

    List<Room> findByFloorNumber(Integer floorNumber);
}
