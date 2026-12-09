package com.ssdcve.config;

import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.StandardEnvironment;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class DatabaseUrlEnvironmentPostProcessorTest {

    private final DatabaseUrlEnvironmentPostProcessor processor =
            new DatabaseUrlEnvironmentPostProcessor();

    @Test
    void postProcess_withStandardPostgresqlUrl_setsJdbcProperties() {
        StandardEnvironment env = new StandardEnvironment();
        env.getPropertySources().addFirst(
                new MapPropertySource("test", Map.of(
                        "DATABASE_URL", "postgresql://appuser:secret123@db.blitz.cloud:5432/ssdcve_prod"
                ))
        );

        processor.postProcessEnvironment(env, new SpringApplication());

        assertThat(env.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:postgresql://db.blitz.cloud:5432/ssdcve_prod");
        assertThat(env.getProperty("spring.datasource.username"))
                .isEqualTo("appuser");
        assertThat(env.getProperty("spring.datasource.password"))
                .isEqualTo("secret123");
    }

    @Test
    void postProcess_withPostgresPrefixAndQueryParams_preservesQuery() {
        StandardEnvironment env = new StandardEnvironment();
        env.getPropertySources().addFirst(
                new MapPropertySource("test", Map.of(
                        "DATABASE_URL", "postgres://admin:pass456@db.internal:5433/custom_db?sslmode=require"
                ))
        );

        processor.postProcessEnvironment(env, new SpringApplication());

        assertThat(env.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:postgresql://db.internal:5433/custom_db?sslmode=require");
        assertThat(env.getProperty("spring.datasource.username"))
                .isEqualTo("admin");
        assertThat(env.getProperty("spring.datasource.password"))
                .isEqualTo("pass456");
    }

    @Test
    void postProcess_withExplicitSsdcveDbUrl_doesNotOverwrite() {
        StandardEnvironment env = new StandardEnvironment();
        env.getPropertySources().addFirst(
                new MapPropertySource("test", Map.of(
                        "DATABASE_URL", "postgresql://ignored:ignored@db.blitz.cloud:5432/ignored",
                        "SSDCVE_DB_URL", "jdbc:postgresql://custom-host:5432/explicit_db"
                ))
        );

        processor.postProcessEnvironment(env, new SpringApplication());

        assertThat(env.getProperty("spring.datasource.url")).isNull();
    }

    @Test
    void postProcess_withEmptyOrNull_doesNothing() {
        StandardEnvironment env = new StandardEnvironment();
        processor.postProcessEnvironment(env, new SpringApplication());
        assertThat(env.getProperty("spring.datasource.url")).isNull();
    }
}
