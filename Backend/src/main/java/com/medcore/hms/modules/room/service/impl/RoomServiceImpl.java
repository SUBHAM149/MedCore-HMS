
package com.medcore.hms.modules.room.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.room.dto.RoomRequest;
import com.medcore.hms.modules.room.entity.Room;
import com.medcore.hms.modules.room.enums.RoomType;
import com.medcore.hms.modules.room.repository.RoomRepository;
import com.medcore.hms.modules.room.service.RoomService;

@Service
@Transactional
public class RoomServiceImpl implements RoomService {

    private final RoomRepository roomRepository;
    private final AuditLogger auditLogger;

    public RoomServiceImpl(
            RoomRepository roomRepository,
            AuditLogger auditLogger) {
        this.roomRepository = roomRepository;
        this.auditLogger = auditLogger;
    }

    // CREATE ROOM
    @Override
    public Room createRoom(RoomRequest request) {

        validateRequest(request);

        if (roomRepository.existsByRoomNumber(request.getRoomNumber().trim())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Room number already exists");
        }

        Room room = new Room();
        copyRequest(room, request);

        if (room.getOccupiedBeds() == null) {
            room.setOccupiedBeds(0);
        }

        if (room.getStatus() == null) {
            room.setStatus(Status.ACTIVE);
        }

        Room savedRoom = roomRepository.save(room);

        auditLogger.log(
                AuditAction.CREATE,
                "ROOM",
                savedRoom.getId(),
                "SYSTEM",
                "New room created: " + savedRoom.getRoomNumber(),
                "127.0.0.1"
        );

        return savedRoom;
    }

    // GET ROOM BY ID
    @Override
    @Transactional(readOnly = true)
    public Room getRoomById(Long id) {
        return findRoom(id);
    }

    // GET ALL ROOMS
    @Override
    @Transactional(readOnly = true)
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    // GET AVAILABLE ROOMS
    @Override
    @Transactional(readOnly = true)
    public List<Room> getAvailableRooms() {
        return roomRepository.findByStatus(Status.ACTIVE)
                .stream()
                .filter(room -> room.getOccupiedBeds() < room.getCapacity())
                .toList();
    }

    // GET ROOMS BY TYPE
    @Override
    @Transactional(readOnly = true)
    public List<Room> getRoomsByType(String roomType) {

        try {
            RoomType type = RoomType.valueOf(roomType.toUpperCase());
            return roomRepository.findByRoomType(type);
        } catch (IllegalArgumentException | NullPointerException ex) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid room type");
        }
    }

    // GET ROOMS BY FLOOR
    @Override
    @Transactional(readOnly = true)
    public List<Room> getRoomsByFloor(Integer floorNumber) {
        return roomRepository.findByFloorNumber(floorNumber);
    }

    // UPDATE ROOM
    @Override
    public Room updateRoom(Long id, RoomRequest request) {

        validateRequest(request);

        Room room = findRoom(id);

        if (roomRepository.existsByRoomNumberAndIdNot(
                request.getRoomNumber().trim(), id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Room number already exists");
        }

        copyRequest(room, request);

        Room updatedRoom = roomRepository.save(room);

        auditLogger.log(
                AuditAction.UPDATE,
                "ROOM",
                updatedRoom.getId(),
                "SYSTEM",
                "Room details updated: " + updatedRoom.getRoomNumber(),
                "127.0.0.1"
        );

        return updatedRoom;
    }

    // UPDATE OCCUPIED BEDS
    @Override
    public Room updateOccupiedBeds(Long id, Integer occupiedBeds) {

        Room room = findRoom(id);

        if (occupiedBeds == null
                || occupiedBeds < 0
                || occupiedBeds > room.getCapacity()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid occupied bed count");
        }

        room.setOccupiedBeds(occupiedBeds);

        Room updatedRoom = roomRepository.save(room);

        auditLogger.log(
                AuditAction.UPDATE,
                "ROOM",
                updatedRoom.getId(),
                "SYSTEM",
                "Occupied bed count updated for room: "
                        + updatedRoom.getRoomNumber()
                        + ". Occupied beds: " + occupiedBeds,
                "127.0.0.1"
        );

        return updatedRoom;
    }

    // DELETE ROOM
    @Override
    public void deleteRoom(Long id) {
        roomRepository.delete(findRoom(id));
    }

    private Room findRoom(Long id) {

        return roomRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Room not found with ID: " + id));
    }

    private void validateRequest(RoomRequest request) {

        if (request == null
                || request.getRoomNumber() == null
                || request.getRoomNumber().trim().isEmpty()
                || request.getRoomType() == null
                || request.getFloorNumber() == null
                || request.getFloorNumber() < 0
                || request.getCapacity() == null
                || request.getCapacity() <= 0
                || request.getRoomCharge() == null
                || request.getRoomCharge().compareTo(BigDecimal.ZERO) < 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please provide valid room details");
        }

        Integer occupied = request.getOccupiedBeds();

        if (occupied != null
                && (occupied < 0 || occupied > request.getCapacity())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Occupied beds must be within room capacity");
        }
    }

    private void copyRequest(Room room, RoomRequest request) {

        room.setRoomNumber(request.getRoomNumber().trim());
        room.setRoomType(request.getRoomType());
        room.setFloorNumber(request.getFloorNumber());
        room.setCapacity(request.getCapacity());
        room.setRoomCharge(request.getRoomCharge());
        room.setDescription(request.getDescription());

        if (request.getOccupiedBeds() != null) {
            room.setOccupiedBeds(request.getOccupiedBeds());
        }

        if (request.getStatus() != null) {
            room.setStatus(request.getStatus());
        }
    }
}
