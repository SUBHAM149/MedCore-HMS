
package com.medcore.hms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MedCoreHmsApplication {

    public static void main(String[] args) {

        SpringApplication.run(
            MedCoreHmsApplication.class, args
        );

        System.out.println("=================================");
        System.out.println("   MEDCORE HMS STARTED SUCCESSFULLY");
        System.out.println("=================================");
    }
}
