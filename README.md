# OCR Studio — Full Stack (React + Spring Boot + Postgres + Docker)

## Run
```bash
docker compose up --build
```
- Frontend: http://localhost:5175
- Backend: http://localhost:8080
- DB: localhost:5433 (user: ocr / pass: ocrpass / db: ocrdb)

## Features
- Clean pastel UI (mint/sky/amber/stone)
- Drag & drop upload, progress, result panel
- History page (last 50 OCR jobs) persisted in Postgres
- Rate limiting (5/min per IP) on `/ocr`
- CORS enabled for local dev
- Health endpoint

## Next Upgrades
- PDF ingestion (pdfbox + image rasterization) then OCR
- JWT login & per-user history
- Multi-language pack install in Dockerfile (`tesseract-ocr-<lang>`)
