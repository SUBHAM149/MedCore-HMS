
package com.medcore.hms.modules.prescription.service;

import java.util.List;

import com.medcore.hms.modules.prescription.dto.PrescriptionRequest;
import com.medcore.hms.modules.prescription.entity.Prescription;

public interface PrescriptionService {

    Prescription createPrescription(PrescriptionRequest request);

    Prescription getPrescriptionById(Long id);

    List<Prescription> getAllPrescriptions();

    List<Prescription> getPrescriptionsByPatient(Long patientId);

    List<Prescription> getPrescriptionsByDoctor(Long doctorId);

    Prescription updatePrescription(
            Long id, PrescriptionRequest request);

    void deletePrescription(Long id);
}
