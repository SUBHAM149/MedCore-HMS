
package com.medcore.hms.modules.report.service;

import com.medcore.hms.modules.report.dto.AppointmentReportResponse;
import com.medcore.hms.modules.report.dto.BillingReportResponse;
import com.medcore.hms.modules.report.dto.DashboardReportResponse;

public interface ReportService {

    DashboardReportResponse getDashboardReport();

    AppointmentReportResponse getAppointmentReport();

    BillingReportResponse getBillingReport();
}
