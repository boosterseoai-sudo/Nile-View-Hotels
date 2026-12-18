package com.nileviewhotels.controller;

import com.nileviewhotels.model.GuestServiceRequest;
import com.nileviewhotels.model.Property;
import com.nileviewhotels.model.ReservationEnquiry;
import com.nileviewhotels.model.RoomCategory;
import com.nileviewhotels.repository.GuestServiceRequestRepository;
import com.nileviewhotels.repository.ReservationEnquiryRepository;
import com.nileviewhotels.service.ConciergeService;
import com.nileviewhotels.service.HotelCatalogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/api")
public class HotelApiController {

    private final HotelCatalogService catalogService;
    private final ReservationEnquiryRepository reservationRepo;
    private final GuestServiceRequestRepository serviceRepo;
    private final ConciergeService conciergeService;

    public HotelApiController(
        HotelCatalogService catalogService,
        ReservationEnquiryRepository reservationRepo,
        GuestServiceRequestRepository serviceRepo,
        ConciergeService conciergeService
    ) {
        this.catalogService = catalogService;
        this.reservationRepo = reservationRepo;
        this.serviceRepo = serviceRepo;
        this.conciergeService = conciergeService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
            "status", "ok",
            "backend", "Java 21 / Spring Boot 3",
            "brand", "ናይል ቪው ሆቴል"
        );
    }

    @GetMapping("/properties")
    public Map<String, Object> getProperties() {
        return Map.of(
            "properties", catalogService.getAllProperties(),
            "offers", catalogService.getActiveOffers(),
            "usdToEtb", 125.0
        );
    }

    @PostMapping("/availability")
    public ResponseEntity<?> checkAvailability(@RequestBody Map<String, Object> payload) {
        String propertyId = String.valueOf(payload.getOrDefault("propertyId", "bahir-dar"));
        String checkIn = String.valueOf(payload.getOrDefault("checkIn", ""));
        String checkOut = String.valueOf(payload.getOrDefault("checkOut", ""));
        int adults = Integer.parseInt(String.valueOf(payload.getOrDefault("adults", 2)));
        int children = Integer.parseInt(String.valueOf(payload.getOrDefault("children", 0)));

        Property property = catalogService.findProperty(propertyId).orElse(null);
        if (property == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Selected property not found."));
        }
        if (!"active".equals(property.status())) {
            return ResponseEntity.badRequest().body(Map.of("error", property.nameEn() + " is coming soon and services are not yet operational."));
        }

        long nights = 1;
        try {
            nights = Math.max(1, ChronoUnit.DAYS.between(LocalDate.parse(checkIn), LocalDate.parse(checkOut)));
        } catch (Exception ignored) { }

        List<RoomCategory> matching = property.rooms().stream()
            .filter(r -> r.maxAdults() >= adults && r.maxChildren() >= children)
            .toList();

        return ResponseEntity.ok(Map.of(
            "propertyId", property.id(),
            "nights", nights,
            "rooms", matching.isEmpty() ? property.rooms() : matching
        ));
    }

    @PostMapping("/reservations")
    public ResponseEntity<?> submitReservation(@Valid @RequestBody ReservationEnquiry enquiry) {
        Property prop = catalogService.findProperty(enquiry.getPropertyId()).orElse(null);
        if (prop != null && !"active".equals(prop.status())) {
            return ResponseEntity.badRequest().body(Map.of("error", prop.nameEn() + " is coming soon and not accepting reservations yet."));
        }
        String prefix = switch (enquiry.getPropertyId()) {
            case "gondar" -> "GD";
            case "debre-tabor" -> "DT";
            default -> "BD";
        };
        int code = ThreadLocalRandom.current().nextInt(1000, 9999);
        enquiry.setReferenceCode("NVH-" + prefix + "-" + code);
        enquiry.setStatus("pending_pms");
        ReservationEnquiry saved = reservationRepo.save(enquiry);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping("/reservations")
    public List<ReservationEnquiry> listReservations() {
        return reservationRepo.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/services")
    public ResponseEntity<?> submitServiceRequest(@Valid @RequestBody GuestServiceRequest req) {
        Property prop = catalogService.findProperty(req.getPropertyId()).orElse(null);
        if (prop != null && !"active".equals(prop.status())) {
            return ResponseEntity.badRequest().body(Map.of("error", prop.nameEn() + " is coming soon and hotel services are not yet operational."));
        }
        int code = ThreadLocalRandom.current().nextInt(1000, 9999);
        req.setTicketCode("GSR-" + code);
        req.setStatus("new");
        GuestServiceRequest saved = serviceRepo.save(req);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping("/services")
    public List<GuestServiceRequest> listServiceRequests() {
        return serviceRepo.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping("/concierge")
    public ResponseEntity<?> concierge(@RequestBody Map<String, String> payload) {
        String message = payload.getOrDefault("message", "").trim();
        String language = payload.getOrDefault("language", "en");
        if (message.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Message is required."));
        }
        String reply = conciergeService.askConcierge(message, language);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
