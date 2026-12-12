
package com.medcore.hms.modules.report.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.appointment.entity.Appointment;
import com.medcore.hms.modules.appointment.repository.AppointmentRepository;
import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.billing.repository.BillingRepository;
import com.medcore.hms.modules.doctor.repository.DoctorRepository;
import com.medcore.hms.modules.patient.repository.PatientRepository;
import com.medcore.hms.modules.report.dto.AppointmentReportResponse;
import com.medcore.hms.modules.report.dto.BillingReportResponse;
import com.medcore.hms.modules.report.dto.DashboardReportResponse;
import com.medcore.hms.modules.report.service.ReportService;
import com.medcore.hms.modules.user.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class ReportServiceImpl implements ReportService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final BillingRepository billingRepository;

    public ReportServiceImpl(
            PatientRepository patientRepository,
            DoctorRepository doctorRepository,
            AppointmentRepository appointmentRepository,
            UserRepository userRepository,
            BillingRepository billingRepository) {

        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
        this.billingRepository = billingRepository;
    }

    @Override
    public DashboardReportResponse getDashboardReport() {

        DashboardReportResponse response =
                new DashboardReportResponse();

        response.setTotalPatients(patientRepository.count());
        response.setTotalDoctors(doctorRepository.count());
        response.setTotalAppointments(appointmentRepository.count());
        response.setTotalUsers(userRepository.count());

        BigDecimal revenue = billingRepository.findAll()
                .stream()
                .map(Billing::getPaidAmount)
                .filter(amount -> amount != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        response.setTotalRevenue(revenue);

        return response;
    }

    @Override
    public AppointmentReportResponse getAppointmentReport() {

        List<Appointment> appointments =
                appointmentRepository.findAll();

        AppointmentReportResponse response =
                new AppointmentReportResponse();

        response.setTotalAppointments(appointments.size());

        response.setScheduledAppointments(
                appointments.stream()
                        .filter(a -> a.getStatus() != null
                                && a.getStatus().name().equals("SCHEDULED"))
                        .count());

        response.setCompletedAppointments(
                appointments.stream()
                        .filter(a -> a.getStatus() != null
                                && a.getStatus().name().equals("COMPLETED"))
                        .count());

        response.setCancelledAppointments(
                appointments.stream()
                        .filter(a -> a.getStatus() != null
                                && a.getStatus().name().equals("CANCELLED"))
                        .count());

        return response;
    }

    @Override
    public BillingReportResponse getBillingReport() {

        List<Billing> bills = billingRepository.findAll();

        BillingReportResponse response =
                new BillingReportResponse();

        BigDecimal total = BigDecimal.ZERO;
        BigDecimal paid = BigDecimal.ZERO;
        BigDecimal pending = BigDecimal.ZERO;

        long paidCount = 0;
        long pendingCount = 0;

        for (Billing bill : bills) {

            BigDecimal totalAmount = bill.getTotalAmount() == null
                    ? BigDecimal.ZERO : bill.getTotalAmount();

            BigDecimal paidAmount = bill.getPaidAmount() == null
                    ? BigDecimal.ZERO : bill.getPaidAmount();

            BigDecimal balanceAmount = bill.getBalanceAmount() == null
                    ? BigDecimal.ZERO : bill.getBalanceAmount();

            total = total.add(totalAmount);
            paid = paid.add(paidAmount);
            pending = pending.add(balanceAmount);

            if (balanceAmount.compareTo(BigDecimal.ZERO) == 0) {
                paidCount++;
            } else if (balanceAmount.compareTo(BigDecimal.ZERO) > 0) {
                pendingCount++;
            }
        }

        response.setTotalBills(bills.size());
        response.setPaidBills(paidCount);
        response.setPendingBills(pendingCount);
        response.setTotalAmount(total);
        response.setPaidAmount(paid);
        response.setPendingAmount(pending);

        return response;
    }
}
