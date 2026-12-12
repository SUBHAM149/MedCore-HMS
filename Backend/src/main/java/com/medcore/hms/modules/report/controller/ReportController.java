
package com.medcore.hms.modules.report.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.report.dto.AppointmentReportResponse;
import com.medcore.hms.modules.report.dto.BillingReportResponse;
import com.medcore.hms.modules.report.dto.DashboardReportResponse;
import com.medcore.hms.modules.report.service.ReportService;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardReportResponse> getDashboardReport() {
        return ResponseEntity.ok(
                reportService.getDashboardReport());
    }

    @GetMapping("/appointments")
    public ResponseEntity<AppointmentReportResponse> getAppointmentReport() {
        return ResponseEntity.ok(
                reportService.getAppointmentReport());
    }

    @GetMapping("/billing")
    public ResponseEntity<BillingReportResponse> getBillingReport() {
        return ResponseEntity.ok(
                reportService.getBillingReport());
    }
}
