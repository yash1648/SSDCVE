package com.ssdcve.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.Ordered;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;

/**
 * Parses standard cloud platform DATABASE_URL (e.g. postgresql://user:pass@host:5432/dbname
 * as injected by Blitz Cloud, Heroku, Render, etc.) into Spring Boot JDBC properties
 * (spring.datasource.url, spring.datasource.username, spring.datasource.password)
 * before the Spring context and DataSource are initialized.
 */
public class DatabaseUrlEnvironmentPostProcessor implements EnvironmentPostProcessor, Ordered {

    private static final Logger LOG = LoggerFactory.getLogger(DatabaseUrlEnvironmentPostProcessor.class);

    @Override
    public int getOrder() {
        return Ordered.HIGHEST_PRECEDENCE + 10;
    }

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        String dbUrl = environment.getProperty("DATABASE_URL");
        if (dbUrl == null || dbUrl.isBlank()) {
            return;
        }

        String explicitJdbcUrl = environment.getProperty("SSDCVE_DB_URL");
        if (explicitJdbcUrl != null && explicitJdbcUrl.startsWith("jdbc:")) {
            return;
        }

        try {
            String cleanUrl = dbUrl.trim();
            if (cleanUrl.startsWith("postgres://")) {
                cleanUrl = "postgresql://" + cleanUrl.substring("postgres://".length());
            }

            if (cleanUrl.startsWith("postgresql://")) {
                URI uri = URI.create(cleanUrl);
                String userInfo = uri.getUserInfo();
                String host = uri.getHost();
                int port = uri.getPort() != -1 ? uri.getPort() : 5432;
                String path = uri.getPath();
                String query = uri.getQuery();

                String jdbcUrl = "jdbc:postgresql://" + host + ":" + port + (path != null ? path : "")
                        + (query != null && !query.isBlank() ? "?" + query : "");

                Map<String, Object> targetProps = new HashMap<>();
                targetProps.put("spring.datasource.url", jdbcUrl);

                if (userInfo != null && userInfo.contains(":")) {
                    String[] creds = userInfo.split(":", 2);
                    targetProps.put("spring.datasource.username", creds[0]);
                    targetProps.put("spring.datasource.password", creds[1]);
                } else if (userInfo != null && !userInfo.isBlank()) {
                    targetProps.put("spring.datasource.username", userInfo);
                }

                environment.getPropertySources().addFirst(
                        new MapPropertySource("cloudDatabaseUrlProperties", targetProps)
                );
                LOG.info("Configured JDBC datasource from DATABASE_URL for host: {}", host);
            }
        } catch (Exception ex) {
            LOG.warn("Failed to parse DATABASE_URL: {}", ex.getMessage());
        }
    }
}
