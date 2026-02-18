package com.krishisahay.backend.dto;

public class CropRequest {

    private String location;
    private String soilType;
    private String season;
    private String waterAvailability;
    private double landSize;

    public CropRequest() {}

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public String getWaterAvailability() { return waterAvailability; }
    public void setWaterAvailability(String waterAvailability) { this.waterAvailability = waterAvailability; }

    public double getLandSize() { return landSize; }
    public void setLandSize(double landSize) { this.landSize = landSize; }
}