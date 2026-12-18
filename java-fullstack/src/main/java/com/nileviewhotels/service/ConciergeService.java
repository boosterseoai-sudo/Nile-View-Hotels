package com.nileviewhotels.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;

@Service
public class ConciergeService {

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newBuilder()
        .connectTimeout(Duration.ofSeconds(10))
        .build();

    public String askConcierge(String message, String language) {
        String apiKey = System.getenv("GEMINI_API_KEY");
        if (apiKey == null || apiKey.isBlank()) {
            return "Our live AI Concierge activates once GEMINI_API_KEY is configured in the server environment. Meanwhile, you can explore Bahir Dar and Gondar (Debre Tabor is coming soon) or submit a reservation enquiry directly on this page.";
        }

        try {
            String systemPrompt = "You are the official luxury hotel concierge for Nile View Hotels (ናይል ቪው ሆቴል) operating in Bahir Dar and Gondar, Ethiopia (Debre Tabor is currently Coming Soon and its hotel services are not yet operational). Answer concisely in language code: " + language + ". Guide guests to submit direct enquiries for Bahir Dar or Gondar without fabricating confirmed availability.";

            Map<String, Object> body = Map.of(
                "system_instruction", Map.of("parts", List.of(Map.of("text", systemPrompt))),
                "contents", List.of(Map.of("parts", List.of(Map.of("text", message))))
            );

            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey))
                .timeout(Duration.ofSeconds(20))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() >= 200 && response.statusCode() < 300) {
                JsonNode root = objectMapper.readTree(response.body());
                JsonNode textNode = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
                if (!textNode.isMissingNode() && !textNode.asText().isBlank()) {
                    return textNode.asText().trim();
                }
            }
            return "Thank you for reaching out to ናይል ቪው ሆቴል. Please contact our reservation desk or submit the booking enquiry form and our team will assist promptly.";
        } catch (Exception ex) {
            return "Concierge service is momentarily busy. Please submit a direct reservation or spa request on the page and our desk will respond shortly.";
        }
    }
}
