
package com.medcore.hms.modules.laboratory.dto.request;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class LaboratoryRequest {

    @NotBlank(message = "Test name is required")
    @Size(max = 150, message = "Test name cannot exceed 150 characters")
    private String testName;

    @NotBlank(message = "Test code is required")
    @Size(max = 50, message = "Test code cannot exceed 50 characters")
    private String testCode;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    @NotNull(message = "Test price is required")
    @DecimalMin(value = "0.0", inclusive = false,
            message = "Test price must be greater than zero")
    private BigDecimal testPrice;

    @Size(max = 100, message = "Sample type cannot exceed 100 characters")
    private String sampleType;

    public LaboratoryRequest() {
    }

    public String getTestName() {
        return testName;
    }

    public void setTestName(String testName) {
        this.testName = testName;
    }

    public String getTestCode() {
        return testCode;
    }

    public void setTestCode(String testCode) {
        this.testCode = testCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getTestPrice() {
        return testPrice;
    }

    public void setTestPrice(BigDecimal testPrice) {
        this.testPrice = testPrice;
    }

    public String getSampleType() {
        return sampleType;
    }

    public void setSampleType(String sampleType) {
        this.sampleType = sampleType;
    }
}
