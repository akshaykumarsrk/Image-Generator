package com.example.demo.controller;

import com.example.demo.service.CaptionService; // ✅ IMPORTANT

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CaptionController {

    @Autowired
    CaptionService captionService;

    @PostMapping("/caption")
    public ResponseEntity<?> generateCaption(@RequestParam("image") MultipartFile file) {
        try {
            String caption = captionService.getCaptionFromML(file);
            return ResponseEntity.ok(caption);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }
}