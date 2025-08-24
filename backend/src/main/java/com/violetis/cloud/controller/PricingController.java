package com.violetis.cloud.controller;

import com.violetis.cloud.model.PricingPlan;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PricingController {

    @GetMapping("/pricing")
    public ResponseEntity<?> pricing() {
        PricingPlan[] plans = new PricingPlan[]{
            new PricingPlan("basic", "Basic", "0", new String[]{"Starter GPU (shared)", "1 project", "Community support"}),
            new PricingPlan("pro", "Pro", "54.90", new String[]{"Dedicated GPU", "5 projects", "Email support"}),
            new PricingPlan("enterprise", "Enterprise", "54.90", new String[]{"Multi-GPU", "Unlimited projects", "24/7 support"})
        };
        return ResponseEntity.ok(plans);
    }
}
