
package com.medcore.hms.modules.receptionist.dto.request;

import java.time.LocalDate;

public class ReceptionistRequest {

    private Long userId;

    private String receptionistCode;

    private String qualification;

    private LocalDate joiningDate;

    private String shift;

    private String deskNumber;

    private String departmentName;

    public ReceptionistRequest() {
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getReceptionistCode() {
        return receptionistCode;
    }

    public void setReceptionistCode(String receptionistCode) {
        this.receptionistCode = receptionistCode;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }

    public String getShift() {
        return shift;
    }

    public void setShift(String shift) {
        this.shift = shift;
    }

    public String getDeskNumber() {
        return deskNumber;
    }

    public void setDeskNumber(String deskNumber) {
        this.deskNumber = deskNumber;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }
}
