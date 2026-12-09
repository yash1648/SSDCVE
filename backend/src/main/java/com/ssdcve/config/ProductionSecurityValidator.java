package com.ssdcve.config;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;

/**
 * Validates security-critical configuration at startup so production
 * deployments cannot silently run with the default development JWT secret.
 */
@Component
public class ProductionSecurityValidator {

    private static final Logger LOG = LoggerFactory.getLogger(ProductionSecurityValidator.class);
    private static final String DEV_JWT_PREFIX = "dev-only-secret-change-me";
    private static final String DEV_KEYSTORE_PASS = "change-me-keystore-password";

    private final Environment environment;
    private final String jwtSecret;
    private final String keystorePassword;

    public ProductionSecurityValidator(
            Environment environment,
            @Value("${ssdcve.jwt.secret}") String jwtSecret,
            @Value("${ssdcve.keystore.password}") String keystorePassword) {
        this.environment = environment;
        this.jwtSecret = jwtSecret;
        this.keystorePassword = keystorePassword;
    }

    @PostConstruct
    public void validate() {
        boolean isProd = Arrays.stream(environment.getActiveProfiles())
                .anyMatch(p -> p.equalsIgnoreCase("prod") || p.equalsIgnoreCase("production"));

        if (jwtSecret == null || jwtSecret.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalStateException("ssdcve.jwt.secret must be at least 32 bytes");
        }

        if (jwtSecret.startsWith(DEV_JWT_PREFIX)) {
            if (isProd) {
                throw new IllegalStateException(
                        "Refusing to start with 'prod' profile using default development JWT secret. Set SSDCVE_JWT_SECRET."
                );
            }
            LOG.warn("Using default development JWT secret. Set SSDCVE_JWT_SECRET before deploying to production.");
        }

        if (DEV_KEYSTORE_PASS.equals(keystorePassword)) {
            LOG.warn("Using default keystore password. Set SSDCVE_KEYSTORE_PASSWORD and rotate keystore for production.");
        }
    }
}
