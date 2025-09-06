package com.example.ocr.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class OcrJob {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
    public String filename;
    public String language;
    @Column(length=65535) public String text;
    public long millis;
    public Instant createdAt = Instant.now();
}
