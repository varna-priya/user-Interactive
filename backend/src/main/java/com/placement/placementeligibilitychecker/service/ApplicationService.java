package com.placement.placementeligibilitychecker.service;

import com.placement.placementeligibilitychecker.model.Application;
import com.placement.placementeligibilitychecker.model.Company;
import com.placement.placementeligibilitychecker.model.Student;
import com.placement.placementeligibilitychecker.repository.ApplicationRepository;
import com.placement.placementeligibilitychecker.repository.CompanyRepository;
import com.placement.placementeligibilitychecker.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CompanyRepository companyRepository;


    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }


    public List<Application> getApplicationsByStudent(Integer studentId) {

        return applicationRepository.findByStudentId(studentId);
    }


    public List<Application> getApplicationsByCompany(Integer companyId) {

        return applicationRepository.findByCompanyId(companyId);
    }


    public List<Application> getApplicationsByStatus(String status) {

        return applicationRepository.findByStatus(status);
    }


    // APPLY COMPANY
    public Application applyCompany(Integer studentId, Integer companyId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));


        Company company = companyRepository.findById(companyId)
                .orElseThrow(() ->
                        new RuntimeException("Company not found"));


        // CHECK WHETHER ALREADY APPLIED
        Application existingApplication =
                applicationRepository
                        .findByStudentIdAndCompanyId(studentId, companyId);


        if (existingApplication != null) {

            throw new RuntimeException(
                    "Already applied to this company"
            );
        }


        // CREATE NEW APPLICATION
        Application application = new Application();

        application.setStudent(student);
        application.setCompany(company);
        application.setStatus("Applied");


        return applicationRepository.save(application);
    }


    // UPDATE STATUS
    public Application updateStatus(
            Integer applicationId,
            String status) {

        Application application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Application not found"
                                ));


        application.setStatus(status);

        return applicationRepository.save(application);
    }
}