package com.krishisahay.backend.service;

import java.util.Map;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import com.krishisahay.backend.model.PredictionLog;
import com.krishisahay.backend.repository.PredictionLogRepository;

@Service
public class DiseaseService {

    private final PredictionLogRepository predictionLogRepository;

    public DiseaseService(PredictionLogRepository predictionLogRepository) {
        this.predictionLogRepository = predictionLogRepository;
    }

    public Map<String, Object> predictDisease(MultipartFile file) {

        String url = "http://localhost:5000/predict";

        try {

            RestTemplate restTemplate = new RestTemplate();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("image", new MultipartInputStreamFileResource(
                    file.getInputStream(),
                    file.getOriginalFilename()
            ));

            HttpEntity<MultiValueMap<String, Object>> requestEntity =
                    new HttpEntity<>(body, headers);

            Map<String, Object> result =
                    restTemplate.postForObject(url, requestEntity, Map.class);

            // Save to DB
            String prediction = (String) result.get("prediction");
            double confidence = Double.parseDouble(result.get("confidence").toString());

            PredictionLog log = new PredictionLog(
                    prediction,
                    confidence,
                    "demo@user.com" // later extract from JWT
            );

            predictionLogRepository.save(log);

            return result;

        } catch (Exception e) {
            throw new RuntimeException("AI Service Error: " + e.getMessage());
        }
    }
}