package com.threadverse12.threadverse12.service;

import com.threadverse12.threadverse12.model.ScheduledEmail;
import com.threadverse12.threadverse12.repository.ScheduledEmailRepository;
import org.quartz.Job;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.quartz.QuartzJobBean;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class EmailScheduler extends QuartzJobBean { // Extend QuartzJobBean for Spring integration

    private MailService mailService;
    private ScheduledEmailRepository repository;

    @Autowired
    public EmailScheduler(MailService mailService, ScheduledEmailRepository repository) {
        this.mailService = mailService;
        this.repository = repository;
    }

    @Override
    protected void executeInternal(JobExecutionContext context) throws JobExecutionException {
        Long emailId = context.getJobDetail().getJobDataMap().getLong("emailId");
        if (emailId == null) {
            throw new JobExecutionException("No emailId provided in JobDataMap");
        }

        ScheduledEmail email = repository.findById(emailId).orElse(null);
        if (email != null && email.getSendTime().isBefore(LocalDateTime.now())) {
            // Simulate getting access token (replace with actual OAuth2 token retrieval)
            String accessToken = getAccessTokenFromContext(context); // Placeholder method
            if (accessToken != null) {
                try {
                    mailService.sendMail(accessToken, "me", email.getTo(), email.getSubject(), email.getBody());
                    repository.delete(email);
                } catch (Exception e) {
                    throw new JobExecutionException("Failed to send scheduled email: " + e.getMessage(), e);
                }
            } else {
                throw new JobExecutionException("No valid access token available");
            }
        }
    }

    // Placeholder method to retrieve access token (implement based on your OAuth2 setup)
    private String getAccessTokenFromContext(JobExecutionContext context) {
        // This is a simplification; integrate with OAuth2AuthorizedClientService
        // Example: Retrieve from a security context or store tokens with the scheduled email
        return null; // Replace with actual logic to get the token
    }
}