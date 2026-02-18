package com.krishisahay.backend.controller;

import org.springframework.web.bind.annotation.*;
import com.krishisahay.backend.dto.CropRequest;
import com.krishisahay.backend.dto.CropResponse;
import com.krishisahay.backend.service.CropService;

@RestController
@RequestMapping("/api/crop")
@CrossOrigin(origins = "http://localhost:5173")
public class CropController {

    private final CropService cropService;

    public CropController(CropService cropService) {
        this.cropService = cropService;
    }

    @GetMapping("/recommend")
    public String test() {
        return "Crop API is working. Use POST to send data.";
    }

    @PostMapping("/recommend")
    public CropResponse recommend(@RequestBody CropRequest request) {
        return cropService.recommendCrop(request);
    }
}
