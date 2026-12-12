
package com.medcore.hms.modules.laboratory.dto.response;

import java.math.BigDecimal;

import com.medcore.hms.common.enums.Status;

public class LaboratoryResponse {

    private Long id;

    private String testName;

    private String testCode;

    private String description;

    private BigDecimal testPrice;

    private String sampleType;

    private Status status;

    public LaboratoryResponse() {
    }

    public LaboratoryResponse(Long id, String testName, String testCode,
            String description, BigDecimal testPrice,
            String sampleType, Status status) {

        this.id = id;
        this.testName = testName;
        this.testCode = testCode;
        this.description = description;
        this.testPrice = testPrice;
        this.sampleType = sampleType;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }
}
