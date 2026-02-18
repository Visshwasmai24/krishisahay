package com.krishisahay.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krishisahay.backend.model.PredictionLog;

public interface PredictionLogRepository
        extends JpaRepository<PredictionLog, Long> {
}