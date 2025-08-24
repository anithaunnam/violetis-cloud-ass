package com.violetis.cloud.controller;

import com.violetis.cloud.model.PromptRequest;
import com.violetis.cloud.model.PromptResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PromptController {

    @PostMapping("/prompt/test")
    public ResponseEntity<?> test(@Valid @RequestBody PromptRequest req) {
        // Demo "inference" echo
        String result = "Echo: " + req.getPrompt();
        return ResponseEntity.ok(new PromptResponse(result, "violetis-text-001"));
    }

    @GetMapping("/admin/metrics")
    public ResponseEntity<?> adminMetrics() {
        // simple sample data
        return ResponseEntity.ok(new int[]{12, 18, 9, 22, 30, 15, 27});
    }
}
