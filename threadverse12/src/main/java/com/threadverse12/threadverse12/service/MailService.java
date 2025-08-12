package com.threadverse12.threadverse12.service;

import com.threadverse12.threadverse12.model.EmailDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MailService {

    private final GmailApiService gmailApiService;

    @Autowired
    public MailService(GmailApiService gmailApiService) {
        this.gmailApiService = gmailApiService;
    }

    public String sendMail(String accessToken, String userId, String to, String subject, String text) {
        try {
            System.out.println("➡️ Attempting to send email via Gmail API...");
            System.out.println("📩 To: " + to);
            System.out.println("📝 Subject: " + subject);
            System.out.println("🧾 Body: " + text);
            gmailApiService.sendMessage(accessToken, userId, to, subject, text);
            System.out.println("✅ Email sent successfully!");
            return "msg_" + System.currentTimeMillis(); // Placeholder message ID
        } catch (Exception e) {
            System.out.println("❌ Error while sending email: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to send email: " + e.getMessage());
        }
    }

    public List<EmailDTO> listMessages(String accessToken, String userId, String label) {
        try {
            System.out.println("➡️ Attempting to list messages from " + label + " via Gmail API...");
            return gmailApiService.listMessages(accessToken, userId, label);
        } catch (Exception e) {
            System.out.println("❌ Error while listing messages: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to list messages: " + e.getMessage());
        }
    }
}