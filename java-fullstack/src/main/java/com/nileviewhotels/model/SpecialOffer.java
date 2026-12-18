package com.nileviewhotels.model;

public record SpecialOffer(
    String id,
    String propertyId,
    String code,
    String titleEn,
    String subtitleEn,
    int discountPercent,
    String validThrough,
    boolean active
) {}
