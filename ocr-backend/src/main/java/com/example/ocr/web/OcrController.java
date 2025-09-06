package com.example.ocr.web;

import com.example.ocr.model.OcrJob;
import com.example.ocr.repo.OcrJobRepo;
import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.List;
import java.util.Map;

@RestController
public class OcrController {
    private final OcrJobRepo repo;
    public OcrController(OcrJobRepo repo){ this.repo = repo; }

    @PostMapping(value="/ocr", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String,Object> ocr(@RequestParam("file") MultipartFile file,
                                  @RequestParam(value="lang", defaultValue="eng") String lang)
            throws IOException, TesseractException {
        long t0 = System.currentTimeMillis();
        File tmp = File.createTempFile("upload-", "-" + file.getOriginalFilename());
        file.transferTo(tmp);

        // Tesseract config (Debian path). Edit if needed.
        Tesseract tess = new Tesseract();
        tess.setDatapath("/usr/share/tesseract-ocr/5/tessdata");
        tess.setLanguage(lang);

        String text = tess.doOCR(tmp);
        long ms = System.currentTimeMillis() - t0;
        Files.deleteIfExists(tmp.toPath());

        OcrJob job = new OcrJob();
        job.filename = file.getOriginalFilename();
        job.language = lang;
        job.text = text;
        job.millis = ms;
        repo.save(job);

        return Map.of("language", lang, "millis", ms, "text", text);
    }

    @GetMapping("/history")
    public List<OcrJob> history(@RequestParam(value="limit", defaultValue="50") int limit){
        List<OcrJob> all = repo.findAll();
        all.sort((a,b)->b.createdAt.compareTo(a.createdAt));
        return all.stream().limit(Math.max(1, Math.min(limit, 200))).toList();
    }

    @GetMapping("/health")
    public Map<String,Object> health(){ return Map.of("ok", true); }
}
