#!/bin/sh
set -e

# Support Blitz Cloud / PaaS standard DATABASE_URL (postgresql://user:pass@host:5432/dbname)
# if SSDCVE_DB_URL is not explicitly configured as a JDBC connection string.
if [ -n "$DATABASE_URL" ] && [ -z "$SSDCVE_DB_URL" ]; then
    CLEAN_URL="${DATABASE_URL#*://}"
    case "$CLEAN_URL" in
        *@*)
            USERPASS="${CLEAN_URL%%@*}"
            HOSTANDPATH="${CLEAN_URL#*@}"
            export SSDCVE_DB_USERNAME="${USERPASS%%:*}"
            export SSDCVE_DB_PASSWORD="${USERPASS#*:}"
            ;;
        *)
            HOSTANDPATH="$CLEAN_URL"
            ;;
    esac
    export SSDCVE_DB_URL="jdbc:postgresql://$HOSTANDPATH"
    echo "[entrypoint] Mapped DATABASE_URL to JDBC datasource"
fi

# Map PORT to SERVER_PORT if set by blitz.cloud
if [ -n "$PORT" ] && [ -z "$SERVER_PORT" ]; then
    export SERVER_PORT="$PORT"
fi

# If keystore directory does not exist, create it
if [ -n "$SSDCVE_KEYSTORE_PATH" ]; then
    KEYSTORE_DIR=$(dirname "$SSDCVE_KEYSTORE_PATH")
    if [ ! -d "$KEYSTORE_DIR" ]; then
        mkdir -p "$KEYSTORE_DIR" 2>/dev/null || true
    fi
fi

if [ "$1" = "java" ]; then
    shift
    exec java $JAVA_OPTS "$@"
fi

exec "$@"
