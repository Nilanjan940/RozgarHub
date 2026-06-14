package com.rozgarhub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;

@SpringBootApplication(exclude = {SecurityAutoConfiguration.class})
public class RozgarHubApplication {
    public static void main(String[] args) {
        SpringApplication.run(RozgarHubApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  RozgarHub Backend Started!");
        System.out.println("  API URL: http://localhost:8080");
        System.out.println("========================================\n");
    }
}