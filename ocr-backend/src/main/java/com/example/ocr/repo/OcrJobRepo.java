package com.example.ocr.repo;
import com.example.ocr.model.OcrJob;
import org.springframework.data.jpa.repository.JpaRepository;
public interface OcrJobRepo extends JpaRepository<OcrJob, Long> { }
