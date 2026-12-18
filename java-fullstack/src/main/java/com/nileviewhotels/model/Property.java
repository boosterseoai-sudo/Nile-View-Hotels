package com.nileviewhotels.model;

import java.util.List;

public record Property(
    String id,
    String nameEn,
    String nameAm,
    String cityEn,
    String cityAm,
    String regionEn,
    String taglineEn,
    String descriptionEn,
    String image,
    List<String> gallery,
    String phone,
    String email,
    String addressEn,
    String checkInTime,
    String checkOutTime,
    String status,
    List<String> facilitiesEn,
    List<MeetingSpace> meetingSpaces,
    List<RoomCategory> rooms
) {
    public record MeetingSpace(String nameEn, int capacityTheater, int capacityBoardroom, int areaSqm) {}
}
