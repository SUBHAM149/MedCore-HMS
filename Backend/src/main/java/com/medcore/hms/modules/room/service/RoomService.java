
package com.medcore.hms.modules.room.service;

import java.util.List;

import com.medcore.hms.modules.room.dto.RoomRequest;
import com.medcore.hms.modules.room.entity.Room;

public interface RoomService {

    Room createRoom(RoomRequest request);

    Room getRoomById(Long id);

    List<Room> getAllRooms();

    List<Room> getAvailableRooms();

    List<Room> getRoomsByType(String roomType);

    List<Room> getRoomsByFloor(Integer floorNumber);

    Room updateRoom(Long id, RoomRequest request);

    Room updateOccupiedBeds(Long id, Integer occupiedBeds);

    void deleteRoom(Long id);
}
