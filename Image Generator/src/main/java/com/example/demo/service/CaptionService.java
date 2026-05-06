package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import org.springframework.util.*;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class CaptionService {

    // 🔥 MAIN METHOD
    public String getCaptionFromML(MultipartFile file) throws IOException {

        // Create RestTemplate
        RestTemplate restTemplate = new RestTemplate();

        // Headers
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        // Body
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file",
                new MultipartInputStreamFileResource(
                        file.getInputStream(),
                        file.getOriginalFilename()
                )
        );

        // Request
        HttpEntity<MultiValueMap<String, Object>> requestEntity =
                new HttpEntity<>(body, headers);

        // Call Python API
        ResponseEntity<String> response = restTemplate.postForEntity(
                "http://localhost:8000/generate-caption",
                requestEntity,
                String.class
        );

        // Return caption
        return response.getBody();
    }
}