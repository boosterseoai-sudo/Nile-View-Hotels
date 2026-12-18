package com.nileviewhotels.model;

import java.util.List;

public record RoomCategory(
    String id,
    String propertyId,
    String roomType,
    String nameEn,
    String nameAm,
    String descriptionEn,
    int sizeSqm,
    int maxAdults,
    int maxChildren,
    String bedTypeEn,
    long rackRateEtb,
    long rackRateUsd,
    List<String> images,
    List<String> amenitiesEn
) {}
