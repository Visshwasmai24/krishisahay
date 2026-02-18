package com.krishisahay.backend.service;

import org.springframework.stereotype.Service;
import com.krishisahay.backend.dto.CropRequest;
import com.krishisahay.backend.dto.CropResponse;

@Service
public class CropService {

    public CropResponse recommendCrop(CropRequest request) {

        String soil = request.getSoilType();
        String season = request.getSeason();
        String water = request.getWaterAvailability();
        double land = request.getLandSize();

        if (season.equalsIgnoreCase("Kharif")
                && soil.equalsIgnoreCase("Black")
                && water.equalsIgnoreCase("Medium")) {

            int score = 90;
            String yield = (18 * land) + " quintals";
            String profit = "₹ " + (yieldToProfit(18 * land));

            return new CropResponse("Cotton", score,
                    "Medium",
                    yield,
                    profit);
        }

        if (season.equalsIgnoreCase("Rabi")
                && soil.equalsIgnoreCase("Loamy")) {

            int score = 85;
            String yield = (20 * land) + " quintals";
            String profit = "₹ " + (yieldToProfit(20 * land));

            return new CropResponse("Wheat", score,
                    "Low",
                    yield,
                    profit);
        }

        return new CropResponse("Rice", 75,
                "Moderate",
                (15 * land) + " quintals",
                "₹ " + (yieldToProfit(15 * land)));
    }

    private int yieldToProfit(double yield) {
        return (int)(yield * 2500);
    }
}