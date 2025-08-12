package com.threadverse12.threadverse12.controller;

import com.threadverse12.threadverse12.model.EmailDTO;
import com.threadverse12.threadverse12.model.EmailRequest;
import com.threadverse12.threadverse12.model.ScheduledEmail; // Assuming this entity exists
import com.threadverse12.threadverse12.repository.ScheduledEmailRepository;
import com.threadverse12.threadverse12.service.AiService;
import com.threadverse12.threadverse12.service.MailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/gmail")
public class GmailController {

    @Autowired
    private MailService mailService;

    @Autowired
    private OAuth2AuthorizedClientService clientService;

    @Autowired
    private AiService aiService;

    @Autowired
    private ScheduledEmailRepository scheduledEmailRepository; // Assuming this repository exists

    @PostMapping("/send")
    public ResponseEntity<?> sendMail(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestBody EmailRequest emailRequest) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }

            OAuth2AuthorizedClient client = clientService.loadAuthorizedClient("google", principal.getName());
            if (client == null || client.getAccessToken() == null) {
                return ResponseEntity.status(401).body("Error: No valid OAuth2 token found");
            }

            String accessToken = client.getAccessToken().getTokenValue();
            String messageId = mailService.sendMail(
                    accessToken,
                    "me",
                    emailRequest.getTo(),
                    emailRequest.getSubject(),
                    emailRequest.getBody()
            );

            return ResponseEntity.ok("Success: Mail sent to " + emailRequest.getTo() + ", Message ID: " + messageId);

        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: Failed to send mail - " + e.getMessage());
        }
    }

    @GetMapping("/messages")
    public ResponseEntity<?> getMessages(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestParam(required = false, defaultValue = "inbox") String label) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }

            OAuth2AuthorizedClient client = clientService.loadAuthorizedClient("google", principal.getName());
            if (client == null || client.getAccessToken() == null) {
                return ResponseEntity.status(401).body("Error: No valid OAuth2 token found");
            }

            String accessToken = client.getAccessToken().getTokenValue();
            List<EmailDTO> messages = mailService.listMessages(accessToken, "me", label);
            return ResponseEntity.ok(messages);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: Failed to list messages - " + e.getMessage());
        }
    }

    @PostMapping("/summarize")
    public ResponseEntity<?> summarize(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestBody Map<String, String> body) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }
            String summary = aiService.summarizeEmail(body.get("emailBody"));
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: Failed to summarize - " + e.getMessage());
        }
    }

    @PostMapping("/translate")
    public ResponseEntity<?> translate(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestBody Map<String, String> body) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }
            String translated = aiService.translateEmail(body.get("emailBody"), body.get("targetLanguage"));
            return ResponseEntity.ok(translated);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: Failed to translate - " + e.getMessage());
        }
    }

    @PostMapping("/generate-template")
    public ResponseEntity<?> generateTemplate(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestBody Map<String, String> body) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }
            String template = aiService.generateTemplate(body.get("type"));
            return ResponseEntity.ok(template);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: Failed to generate template - " + e.getMessage());
        }
    }

    @PostMapping("/schedule")
    public ResponseEntity<?> scheduleMail(
            @AuthenticationPrincipal OAuth2User principal,
            @RequestBody ScheduledEmail scheduledEmail) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body("Error: User not authenticated");
            }
            scheduledEmailRepository.save(scheduledEmail); // Save to trigger Quartz job
            return ResponseEntity.ok("Email scheduled for " + scheduledEmail.getSendTime());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error scheduling email - " + e.getMessage());
        }
    }
}