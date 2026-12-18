package com.nileviewhotels.service;

import com.nileviewhotels.model.Property;
import com.nileviewhotels.model.RoomCategory;
import com.nileviewhotels.model.SpecialOffer;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HotelCatalogService {

    private final List<Property> properties = List.of(
        new Property(
            "bahir-dar",
            "Nile View Hotels — Bahir Dar",
            "ናይል ቪው ሆቴሎች — ባህር ዳር",
            "Bahir Dar",
            "ባህር ዳር",
            "Lake Tana Shoreline, Amhara",
            "Lakeside serenity by the new Blue Nile cable-stayed bridge and Lake Tana.",
            "Set along the tranquil shores of Lake Tana near Bahir Dar’s iconic newly built cable-stayed Blue Nile Bridge, our flagship property pairs contemporary architecture with panoramic water views, 6 meeting halls, and a luxury spa.",
            "/assets/aistudio/Bridege_8eb8fca7.webp",
            List.of(
                "/assets/aistudio/Bridege_8eb8fca7.webp",
                "/assets/aistudio/exterior_building_nile_view_9f70d6e4.jpg",
                "/assets/aistudio/Golden_Horizon_Over_Tranquil_Waters_4d70a44d.webp",
                "/assets/aistudio/View_2779de33.jpg"
            ),
            "+251 58 220 4800",
            "bahirdar@nileviewhotels.com",
            "Lake Tana Promenade, Kebele 13, Bahir Dar, Ethiopia",
            "14:00",
            "12:00",
            "active",
            List.of("Lake-facing Infinity Pool", "Signature Terrace Dining", "Private Boat Jetty", "6 Meeting Halls (500+ to 30)", "Luxury Spa & Sauna"),
            List.of(
                new Property.MeetingSpace("Tana Grand Hall", 520, 180, 620),
                new Property.MeetingSpace("Abay Conference Hall", 250, 90, 320),
                new Property.MeetingSpace("Tis Abay Hall", 150, 60, 195),
                new Property.MeetingSpace("Blue Nile Syndicate Room A", 80, 36, 110),
                new Property.MeetingSpace("Bezawit Syndicate Room B", 50, 28, 72),
                new Property.MeetingSpace("Executive Syndicate Room C", 30, 20, 48)
            ),
            List.of(
                new RoomCategory("bd-single-lake", "bahir-dar", "single", "Single Room with Lake View", "ሲንግል ክፍል (የሐይቅ እይታ)",
                    "Intimate 18 m² lake-view room featuring balcony, bath, sound proofing, air conditioning, minibar, and tea/coffee maker.",
                    18, 1, 0, "1 Single Bed", 11500, 92,
                    List.of("/assets/aistudio/Single_Room_Bahir_Dar_3eaa4d4b.jpg"),
                    List.of("Lake View", "Balcony", "Bath", "Sound Proofing", "Air Conditioning", "Minibar", "Tea/Coffee Maker", "Flat-screen TV", "Refrigerator", "Free Wi-Fi")),
                new RoomCategory("bd-queen-garden", "bahir-dar", "queen", "Queen Room with Garden View", "ኩዊን ክፍል (የአትክልት እይታ)",
                    "Well-appointed 18 m² room with private balcony, bath, sound proofing, air conditioning, minibar, and garden/water views.",
                    18, 2, 1, "1 Queen Bed", 13200, 106,
                    List.of("/assets/aistudio/photo_2026-09-01_17-55-41_071bab42.jpg"),
                    List.of("Garden & Water View", "Balcony", "Bath", "Sound Proofing", "Air Conditioning", "Minibar", "Tea/Coffee Maker", "Flat-screen TV", "Refrigerator", "Free Wi-Fi")),
                new RoomCategory("bd-king-lake", "bahir-dar", "king", "King Room with Lake View", "ኪንግ ክፍል (የሐይቅ እይታ)",
                    "Spacious 25 m² lake-view king room with balcony, bath, sound proofing, air conditioning, minibar, work desk, and free Wi-Fi.",
                    25, 2, 1, "1 King Bed", 16500, 132,
                    List.of("/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp"),
                    List.of("Lake View", "Balcony", "Bath", "Sound Proofing", "Air Conditioning", "Minibar", "Tea/Coffee Maker", "Flat-screen TV", "Refrigerator", "Free Wi-Fi")),
                new RoomCategory("bd-twin-lake", "bahir-dar", "twin", "Twin Room with Lake View", "ትዊን ክፍል (የሐይቅ እይታ)",
                    "Bright 25 m² twin-bed room featuring private balcony, bath, sound proofing, air conditioning, minibar, and lake views.",
                    25, 2, 1, "2 Twin Beds", 16500, 132,
                    List.of("/assets/aistudio/Twin_room_e9bf7fc1.jpg", "/assets/aistudio/Twin_rooms_in_bahir_Dar_cb51543a.webp"),
                    List.of("Lake View", "Balcony", "Bath", "Sound Proofing", "Air Conditioning", "Minibar", "Tea/Coffee Maker", "Flat-screen TV", "Refrigerator", "Free Wi-Fi")),
                new RoomCategory("bd-suite-river", "bahir-dar", "suite", "Suite with River View", "ስዊት (የወንዝ እይታ)",
                    "Generous 56 m² suite overlooking the river with balcony, marble jacuzzi bath, separate lounge, sound proofing, minibar, and free Wi-Fi.",
                    56, 3, 2, "1 King Bed + Lounge", 28000, 224,
                    List.of("/assets/aistudio/suite_room_b0f5a2c3.webp", "/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp", "/assets/aistudio/Modern_Hotel_Lobby_with_Blue_Sofas_17bbcd24.webp", "/assets/aistudio/suite_room_bathrooom_7cbffdbc.webp"),
                    List.of("River & Water View", "Balcony", "Jacuzzi Bath", "Sound Proofing", "Air Conditioning", "Minibar", "Tea/Coffee Maker", "Flat-screen TV", "Refrigerator", "Free Wi-Fi"))
            )
        ),
        new Property(
            "gondar",
            "Nile View Hotels — Gondar",
            "ናይል ቪው ሆቴሎች — ጎንደር",
            "Gondar",
            "ጎንደር",
            "Royal Highlands, Amhara",
            "Architectural warmth inspired by the royal city of Gondar.",
            "Minutes from the UNESCO-listed Fasil Ghebbi castles, offering dressed Ethiopian stone architecture, 3 conference halls, and serene highland hospitality.",
            "/src/assets/images/property_gondar_1797428729745.jpg",
            List.of("/src/assets/images/property_gondar_1797428729745.jpg"),
            "+251 58 111 6200",
            "gondar@nileviewhotels.com",
            "Fasilides Avenue, Piazza District, Gondar, Ethiopia",
            "14:00",
            "12:00",
            "active",
            List.of("Stone Courtyard Pool", "Heritage Fine Dining", "Simien Excursion Desk", "3 Meeting Rooms (200 to 40)"),
            List.of(
                new Property.MeetingSpace("Gondar Royal Hall", 200, 70, 280),
                new Property.MeetingSpace("Fasil Conference Room", 100, 40, 145),
                new Property.MeetingSpace("Simien Syndicate Room", 40, 24, 64)
            ),
            List.of(
                new RoomCategory("gd-single", "gondar", "single", "Single Room", "ሲንግል ክፍል",
                    "Quiet 18 m² highland single room with private bathroom, work desk, flat-screen TV, tea/coffee maker, and free Wi-Fi.",
                    18, 1, 0, "1 Single Bed", 7900, 63,
                    List.of("/assets/aistudio/Single_Room_Bahir_Dar_3eaa4d4b.jpg"),
                    List.of("Single Bed", "Private Bathroom", "Free Wi-Fi", "Flat-screen TV", "Work Desk", "Tea/Coffee Maker")),
                new RoomCategory("gd-king", "gondar", "king", "King Room", "ኪንግ ክፍል",
                    "Warm, quietly finished king guest room designed for restful stays in the royal highlands.",
                    32, 2, 1, "1 King Bed", 13200, 106,
                    List.of("/src/assets/images/suite_executive_room_1797428730174.jpg"),
                    List.of("King Bed", "Private Bathroom", "Free Wi-Fi", "Flat-screen TV", "Work Desk")),
                new RoomCategory("gd-twin-shared", "gondar", "twin", "Twin Room with Shared Bathroom", "ትዊን ክፍል (የጋራ መታጠቢያ)",
                    "Comfortable twin-bed room with well-maintained shared bathroom access.",
                    22, 2, 0, "2 Twin Beds", 8900, 71,
                    List.of("/assets/aistudio/Twin_rooms_in_bahir_Dar_cb51543a.webp"),
                    List.of("Twin Beds", "Shared Bathroom", "Free Wi-Fi", "Fresh Linens")),
                new RoomCategory("gd-superior-queen", "gondar", "queen", "Superior Queen Room", "ሱፔሪየር ኩዊን ክፍል",
                    "Elevated queen room combining generous comfort and refined highland furnishings.",
                    28, 2, 1, "1 Queen Bed", 11800, 94,
                    List.of("/assets/aistudio/photo_2026-09-01_17-55-41_071bab42.jpg"),
                    List.of("Queen Bed", "Private Bathroom", "Free Wi-Fi", "Seating Area")),
                new RoomCategory("gd-suite-city", "gondar", "suite", "Suite with City View", "ስዊት (የከተማ እይታ)",
                    "Generous highland suite with separate seating area and panoramic views over historic Gondar.",
                    58, 3, 1, "1 King Bed + Lounge", 20500, 164,
                    List.of("/assets/aistudio/suite_room_b0f5a2c3.webp", "/assets/aistudio/Modern_Hotel_Lobby_with_Blue_Sofas_17bbcd24.webp", "/src/assets/images/property_gondar_1797428729745.jpg"),
                    List.of("City View", "Separate Living Room", "Free Wi-Fi", "Flat-screen TV", "Tea/Coffee Maker"))
            )
        ),
        new Property(
            "debre-tabor",
            "Nile View Hotels — Debre Tabor",
            "ናይል ቪው ሆቴሎች — ደብረ ታቦር",
            "Debre Tabor",
            "ደብረ ታቦር",
            "South Gondar Highlands, Amhara",
            "Coming Soon — A peaceful highland sanctuary above the valley mist.",
            "Perched atop the cool green escarpment of Debre Tabor at 2,700 meters with panoramic fire-lit terraces and restorative mountain air.",
            "/src/assets/images/property_debre_tabor_1797428726384.jpg",
            List.of("/src/assets/images/property_debre_tabor_1797428726384.jpg"),
            "+251 58 441 3100",
            "debretabor@nileviewhotels.com",
            "Highland Ridge Road, Kebele 04, Debre Tabor, Ethiopia",
            "14:00",
            "12:00",
            "coming_soon",
            List.of("Panoramic Fire-Pit Terrace", "Highland Dining Room", "Conference & Retreat Hall", "Guided Ridge Walks"),
            List.of(
                new Property.MeetingSpace("Guna Retreat Hall", 120, 40, 190)
            ),
            List.of(
                new RoomCategory("dt-single", "debre-tabor", "single", "Single Room", "ሲንግል ክፍል",
                    "Warm timber-accented 18 m² single guest room overlooking the Debre Tabor hills with high-speed Wi-Fi and tea/coffee bar.",
                    18, 1, 0, "1 Single Bed", 7500, 60,
                    List.of("/assets/aistudio/Single_Room_Bahir_Dar_3eaa4d4b.jpg"),
                    List.of("Valley View", "Heated Towel Rack", "Tea & Coffee Bar", "High-speed Wi-Fi", "Work Desk")),
                new RoomCategory("dt-highland-deluxe", "debre-tabor", "king", "King Room — Highland Valley Deluxe", "ኪንግ ክፍል — ሀይላንድ ቫሊ ዴላክስ",
                    "Cozy timber-lined king sanctuary overlooking rolling green ridges and morning valley mist.",
                    32, 2, 1, "1 King Bed", 10800, 86,
                    List.of("/src/assets/images/property_debre_tabor_1797428726384.jpg"),
                    List.of("Valley View", "Tea & Coffee Bar", "Free Wi-Fi", "Work Desk")),
                new RoomCategory("dt-twin", "debre-tabor", "twin", "Twin Room", "ትዊን ክፍል",
                    "Spacious 26 m² twin-bed highland room tailored for trekking companions, NGO teams, and tour groups.",
                    26, 2, 1, "2 Twin Beds", 10400, 83,
                    List.of("/assets/aistudio/Twin_room_e9bf7fc1.jpg", "/assets/aistudio/Twin_rooms_in_bahir_Dar_cb51543a.webp"),
                    List.of("Twin Beds", "Valley View", "Heated Towel Rack", "High-speed Wi-Fi", "Tea & Coffee Bar")),
                new RoomCategory("dt-queen", "debre-tabor", "queen", "Queen Room", "ኩዊን ክፍል",
                    "Serene 24 m² queen room with warm wood finishes, fresh mountain air, and dedicated workspace.",
                    24, 2, 1, "1 Queen Bed", 9600, 77,
                    List.of("/assets/aistudio/photo_2026-09-01_17-55-41_071bab42.jpg"),
                    List.of("Queen Bed", "Valley View", "Heated Towel Rack", "High-speed Wi-Fi", "Work Desk")),
                new RoomCategory("dt-panorama-suite", "debre-tabor", "suite", "Suite Room — Panorama Ridge Suite", "ስዊት ክፍል — ፓኖራማ ሪጅ ስዊት",
                    "Corner glass suite with private stone deck, lounge seating, and sweeping escarpment views.",
                    54, 2, 2, "1 King Bed + Lounge", 16900, 135,
                    List.of("/assets/aistudio/suite_room_b0f5a2c3.webp", "/src/assets/images/suite_executive_room_1797428730174.jpg"),
                    List.of("Private Stone Deck", "Lounge Seating", "Smart TV", "Fireplace Accent"))
            )
        )
    );

    private final List<SpecialOffer> offers = List.of(
        new SpecialOffer("direct-save", "all", "NILEDIRECT", "Direct Booking Privilege",
            "Save 12% on flexible rack rates when you enquire directly with Nile View Hotels.", 12, "2027-03-31", true),
        new SpecialOffer("long-stay", "bahir-dar", "TANASTAY5", "Lake Tana Extended Stay",
            "Stay 5 nights or more in Bahir Dar and receive 18% off plus complimentary airport transfer.", 18, "2027-06-30", true),
        new SpecialOffer("gondar-weekend", "gondar", "ROYALWKND", "Royal Gondar Weekend",
            "Two-night heritage escape with breakfast and guided Fasil Ghebbi transfer.", 15, "2027-05-31", true),
        new SpecialOffer("corporate-summit", "all", "NILECORP", "Corporate & NGO Partnership",
            "Preferred contracted rates and conference room packages for teams and diplomatic missions.", 10, "2027-12-31", true)
    );

    public List<Property> getAllProperties() { return properties; }

    public Optional<Property> findProperty(String id) {
        return properties.stream().filter(p -> p.id().equals(id)).findFirst();
    }

    public List<SpecialOffer> getActiveOffers() {
        return offers.stream().filter(SpecialOffer::active).toList();
    }
}
