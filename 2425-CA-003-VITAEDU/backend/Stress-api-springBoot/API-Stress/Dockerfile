# Etapa de build
FROM maven:3.8.4-openjdk-17-slim AS build
WORKDIR /app
COPY API-Stress/pom.xml ./
COPY API-Stress/src ./src
RUN mvn clean package -DskipTests

# Etapa de ejecución
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

# Crear usuario no root
RUN useradd -m -u 1000 spring

# Crear carpetas de mediafiles (si tu API las usa)
RUN mkdir -p /app/mediafiles/profileimages \
    /app/mediafiles/institutionimages \
    /app/mediafiles/eyeimages && \
    chown -R spring:spring /app/mediafiles && \
    chmod -R 755 /app/mediafiles

# Cambiar a usuario spring
USER spring

# Copiar el .jar generado y renombrarlo a app.jar
COPY --from=build /app/target/*.jar app.jar

# Puerto de la aplicación
ENV PORT=8081
ENV SERVER_PORT=${PORT}

# Puedes cambiar el perfil de Spring aquí si lo deseas
# Por defecto: prod
ENTRYPOINT ["sh", "-c", "java -XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0 -Dserver.port=${PORT} -Dspring.profiles.active=prod -jar app.jar"] 