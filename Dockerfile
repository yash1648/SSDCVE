# Multi-stage Dockerfile for SSDCVE Backend
# Stage 1: Build application JAR
FROM eclipse-temurin:21-jdk-alpine AS builder

WORKDIR /workspace

# Copy Maven wrapper & POM to leverage Docker layer caching
COPY backend/.mvn/ .mvn/
COPY backend/mvnw backend/pom.xml ./

RUN chmod +x ./mvnw && ./mvnw dependency:go-offline -B || true

# Copy source code and default keystore
COPY backend/src/ src/
COPY backend/keystore/ keystore/

# Build production jar
RUN ./mvnw clean package -DskipTests -B

# Stage 2: Production runtime image
FROM eclipse-temurin:21-jre-alpine AS runner

# Create non-root user
RUN addgroup -S ssdcve && adduser -S ssdcve -G ssdcve

WORKDIR /app

# Prepare storage directories and ensure ownership
RUN mkdir -p /app/keystore && chown -R ssdcve:ssdcve /app

# Copy JAR and initial keystore from builder
COPY --from=builder --chown=ssdcve:ssdcve /workspace/target/ssdcve-0.0.1-SNAPSHOT.jar /app/app.jar
COPY --from=builder --chown=ssdcve:ssdcve /workspace/keystore/ssdcve.p12 /app/keystore/ssdcve.p12
COPY --chown=ssdcve:ssdcve backend/docker-entrypoint.sh /app/docker-entrypoint.sh
RUN chmod +x /app/docker-entrypoint.sh

USER ssdcve:ssdcve

# Expose ports: 8080 (Blitz Cloud standard) and 6969 (SSDCVE default)
EXPOSE 8080 6969

ENV PORT=8080 \
    SERVER_PORT=8080 \
    SSDCVE_KEYSTORE_PATH=/app/keystore/ssdcve.p12 \
    JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0 -Djava.security.egd=file:/dev/./urandom"

ENTRYPOINT ["/app/docker-entrypoint.sh"]
CMD ["java", "-jar", "/app/app.jar"]
