# OCR Backend

- `/ocr` (POST multipart) -> runs Tesseract OCR, stores result in Postgres
- `/history` (GET) -> returns recent jobs
- `/health` -> readiness

Includes:
- CORS wide-open for demo
- 5 req/min rate limit on `/ocr` per IP (simple in-memory bucket)

> Note: Tesseract data path is Debian default. Adjust if base image changes.
