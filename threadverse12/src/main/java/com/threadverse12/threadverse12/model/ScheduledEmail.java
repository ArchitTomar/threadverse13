package com.threadverse12.threadverse12.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class ScheduledEmail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String to;
    private String subject;

    @Column(columnDefinition = "TEXT")
    private String body;

    private LocalDateTime sendTime; // ✅ This is the scheduled time

    public ScheduledEmail() {
    }

    // Getters and setters
    public LocalDateTime getSendTime() {
        return sendTime;
    }

    public void setSendTime(LocalDateTime sendTime) {
        this.sendTime = sendTime;
    }

    public String getTo() {
        return to;
    }

    public void setTo(String to) {
        this.to = to;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }
}
