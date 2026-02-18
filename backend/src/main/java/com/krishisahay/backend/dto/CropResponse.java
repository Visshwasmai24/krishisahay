package com.krishisahay.backend.dto;

public class CropResponse {

    private String cropName;
    private int suitabilityScore;
    private String riskLevel;
    private String expectedYield;
    private String estimatedProfit;

    public CropResponse() {}

    public CropResponse(String cropName, int suitabilityScore,
                        String riskLevel, String expectedYield,
                        String estimatedProfit) {
        this.cropName = cropName;
        this.suitabilityScore = suitabilityScore;
        this.riskLevel = riskLevel;
        this.expectedYield = expectedYield;
        this.estimatedProfit = estimatedProfit;
    }

    public String getCropName() { return cropName; }
    public int getSuitabilityScore() { return suitabilityScore; }
    public String getRiskLevel() { return riskLevel; }
    public String getExpectedYield() { return expectedYield; }
    public String getEstimatedProfit() { return estimatedProfit; }
}