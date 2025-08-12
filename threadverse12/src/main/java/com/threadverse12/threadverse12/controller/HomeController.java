package com.threadverse12.threadverse12.controller;

import com.threadverse12.threadverse12.model.EmailRequest;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HomeController {

    @GetMapping("/user")
    public Map<String, Object> getUser(@AuthenticationPrincipal OAuth2User principal) {
        Map<String, Object> user = new HashMap<>();
        if (principal != null) {
            user.put("name", principal.getAttribute("name"));
            user.put("email", principal.getAttribute("email"));
        }
        return user;
    }

    // Removed MVC-style / and /home mappings since frontend handles routing
}