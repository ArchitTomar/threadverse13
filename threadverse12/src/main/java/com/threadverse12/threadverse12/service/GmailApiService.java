package com.threadverse12.threadverse12.service;

import com.google.api.client.googleapis.auth.oauth2.GoogleCredential;
import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.json.jackson2.JacksonFactory;
import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.model.Message;
import com.google.api.services.gmail.model.MessagePart;
import com.threadverse12.threadverse12.model.EmailDTO;
import org.apache.commons.codec.binary.Base64;
import org.springframework.stereotype.Service;

import javax.mail.Message.RecipientType;
import javax.mail.Session;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeMessage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.ArrayList;
import java.util.List;
import java.util.Properties;

@Service
public class GmailApiService {

    public Gmail getGmailService(String accessToken) throws IOException, GeneralSecurityException {
        GoogleCredential credential = new GoogleCredential().setAccessToken(accessToken);
        return new Gmail.Builder(
                GoogleNetHttpTransport.newTrustedTransport(),
                JacksonFactory.getDefaultInstance(),
                credential)
                .setApplicationName("threadverse12")
                .build();
    }

    public List<EmailDTO> listMessages(String accessToken, String userId, String label) throws IOException, GeneralSecurityException {
        Gmail service = getGmailService(accessToken);
        String query = "in:" + label; // Dynamic label query (e.g., "sent", "drafts", "spam", "trash")
        List<Message> messages = service.users().messages().list(userId)
                .setQ(query)
                .setMaxResults(10L) // Limit to 10 messages
                .execute()
                .getMessages();

        List<EmailDTO> emailDTOs = new ArrayList<>();
        if (messages != null) {
            for (Message msg : messages) {
                Message fullMessage = service.users().messages().get(userId, msg.getId()).setFormat("full").execute();
                emailDTOs.add(parseMessage(fullMessage));
            }
        }
        return emailDTOs;
    }

    private EmailDTO parseMessage(Message message) {
        EmailDTO dto = new EmailDTO();
        dto.setId(message.getId());

        if (message.getPayload() != null && message.getPayload().getHeaders() != null) {
            for (com.google.api.services.gmail.model.MessagePartHeader header : message.getPayload().getHeaders()) {
                switch (header.getName()) {
                    case "From":
                        dto.setFrom(header.getValue());
                        break;
                    case "Subject":
                        dto.setSubject(header.getValue());
                        break;
                    case "Date":
                        dto.setTime(header.getValue());
                        break;
                }
            }
        }

        dto.setPreview(message.getSnippet());

        String bodyHtml = "";
        if (message.getPayload() != null) {
            if (message.getPayload().getBody() != null && message.getPayload().getBody().getData() != null) {
                bodyHtml = new String(Base64.decodeBase64(message.getPayload().getBody().getData()));
            } else if (message.getPayload().getParts() != null) {
                for (MessagePart part : message.getPayload().getParts()) {
                    if ("text/html".equals(part.getMimeType()) && part.getBody() != null && part.getBody().getData() != null) {
                        bodyHtml = new String(Base64.decodeBase64(part.getBody().getData()));
                        break;
                    } else if ("text/plain".equals(part.getMimeType()) && part.getBody() != null && part.getBody().getData() != null) {
                        bodyHtml = new String(Base64.decodeBase64(part.getBody().getData()));
                    }
                }
            }
        }
        dto.setBodyHtml(bodyHtml);

        return dto;
    }

    public void sendMessage(String accessToken, String userId, String to, String subject, String body)
            throws IOException, GeneralSecurityException, javax.mail.MessagingException {
        Gmail service = getGmailService(accessToken);
        MimeMessage email = createEmail(to, userId, subject, body);
        Message message = createMessageWithEmail(email);
        service.users().messages().send(userId, message).execute();
    }

    private MimeMessage createEmail(String to, String from, String subject, String bodyText)
            throws javax.mail.MessagingException {
        Properties props = new Properties();
        Session session = Session.getDefaultInstance(props, null);
        MimeMessage email = new MimeMessage(session);
        email.setFrom(new InternetAddress(from));
        email.addRecipient(RecipientType.TO, new InternetAddress(to));
        email.setSubject(subject);
        email.setText(bodyText);
        return email;
    }

    private Message createMessageWithEmail(MimeMessage email) throws IOException, javax.mail.MessagingException {
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        email.writeTo(buffer);
        byte[] rawMessageBytes = buffer.toByteArray();
        String encodedEmail = Base64.encodeBase64URLSafeString(rawMessageBytes);
        Message message = new Message();
        message.setRaw(encodedEmail);
        return message;
    }
}