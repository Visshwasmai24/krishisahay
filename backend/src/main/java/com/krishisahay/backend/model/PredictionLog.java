package com.krishisahay.backend.model;

import jakarta.persistence.*;

@Entity
public class PredictionLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String prediction;
    private double confidence;
    private String userEmail;

    public PredictionLog() {}

    public PredictionLog(String prediction, double confidence, String userEmail) {
        this.prediction = prediction;
        this.confidence = confidence;
        this.userEmail = userEmail;
    }

    public Long getId() { return id; }
    public String getPrediction() { return prediction; }
    public double getConfidence() { return confidence; }
    public String getUserEmail() { return userEmail; }

    public void setPrediction(String prediction) { this.prediction = prediction; }
    public void setConfidence(double confidence) { this.confidence = confidence; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
}