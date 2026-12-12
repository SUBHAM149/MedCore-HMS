package com.medcore.hms.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI medCoreOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("MedCore HMS API")
                        .description("Hospital Management System REST API Documentation")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("MedCore HMS Development Team")));
    }
}