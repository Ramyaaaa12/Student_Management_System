
# Use Java 21 runtime
FROM eclipse-temurin:21-jre

# Create application directory
WORKDIR /app

# Copy Spring Boot JAR into Docker image
COPY target/StudentManagementSystem-0.0.1-SNAPSHOT.jar app.jar

# Application runs on port 8081
EXPOSE 8081

# Start Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]
