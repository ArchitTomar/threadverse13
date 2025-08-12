package com.threadverse12.threadverse12.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class AiService {

    @Value("${huggingface.api.key}")
    private String hfApiKey;

    @Value("${huggingface.model.summarization}")
    private String summarizationModel;

    @Value("${huggingface.model.translation}")
    private String translationModel;

    @Value("${huggingface.model.template}")
    private String templateModel;

    private final RestTemplate restTemplate = new RestTemplate();

    private String callHuggingFace(String model, Object input) {
        String url = "https://api-inference.huggingface.co/models/" + model;

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + hfApiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = new HashMap<>();
        body.put("inputs", input);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                request,
                String.class
        );

        return response.getBody();
    }

    // Summarization
    public String summarizeEmail(String emailBody) {
        return callHuggingFace(summarizationModel, emailBody);
    }

    // Translation (using Helsinki-NLP models)
    public String translateEmail(String emailBody, String targetLanguage) {
        // For translation models like Helsinki-NLP, inputs is just the text
        // Use different model URLs for different languages if needed
        return callHuggingFace(translationModel, emailBody);
    }

    // Template generation (text generation models)
    public String generateTemplate(String templateType) {
        String prompt;
        switch (templateType.toLowerCase()) {
            case "internship":
                prompt = "Write a professional email template for applying to an internship.";
                break;
            case "hr":
                prompt = "Write a professional HR inquiry email template.";
                break;
            default:
                prompt = "Write a general professional email template.";
        }
        return callHuggingFace(templateModel, prompt);
    }
}
