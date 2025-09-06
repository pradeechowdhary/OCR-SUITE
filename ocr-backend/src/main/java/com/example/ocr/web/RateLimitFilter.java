package com.example.ocr.web;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Simple IP-based token bucket: 5 requests/min for POST /ocr.
 * No lambdas or fancy APIs — compiles on any JDK 17 build toolchain.
 */
@Component
public class RateLimitFilter implements Filter {

    static class Bucket {
        int tokens;
        long resetEpochSec;
        Bucket() {
            this.tokens = 5; // tokens per window
            this.resetEpochSec = Instant.now().getEpochSecond() + 60; // 60s window
        }
    }

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<String, Bucket>();

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        // only guard POST /ocr
        if ("POST".equalsIgnoreCase(req.getMethod()) && "/ocr".equals(req.getRequestURI())) {
            String ip = req.getRemoteAddr();
            Bucket b = buckets.get(ip);
            long now = Instant.now().getEpochSecond();

            if (b == null || now > b.resetEpochSec) {
                b = new Bucket();
                buckets.put(ip, b);
            }

            if (b.tokens <= 0) {
                res.setStatus(429);
                res.setContentType("application/json");
                res.getWriter().write("{\"error\":\"rate limit (5/min)\"}");
                res.getWriter().flush();
                return;
            }
            b.tokens--;
        }

        chain.doFilter(request, response);
    }
}
