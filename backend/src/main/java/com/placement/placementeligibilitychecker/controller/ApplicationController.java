package com.placement.placementeligibilitychecker.controller;

import com.placement.placementeligibilitychecker.model.Application;
import com.placement.placementeligibilitychecker.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.ResponseEntity;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService service;

    @GetMapping
    public List<Application> getAllApplications() {
        return service.getAllApplications();
    }

    @GetMapping("/student/{studentId}")
    public List<Application> getApplicationsByStudent(
            @PathVariable Integer studentId) {

        return service.getApplicationsByStudent(studentId);
    }

    @GetMapping("/company/{companyId}")
    public List<Application> getApplicationsByCompany(
            @PathVariable Integer companyId) {

        return service.getApplicationsByCompany(companyId);
    }

    @PostMapping("/{studentId}/{companyId}")
    public ResponseEntity<?> applyCompany(
            @PathVariable Integer studentId,
            @PathVariable Integer companyId) {

        try {
            Application application =
                    service.applyCompany(studentId, companyId);

            return ResponseEntity.ok(application);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    @GetMapping("/status/{status}")
    public List<Application> getApplicationsByStatus(
            @PathVariable String status) {

        return service.getApplicationsByStatus(status);
    }

    @PutMapping("/{applicationId}/status")
    public Application updateStatus(
            @PathVariable Integer applicationId,
            @RequestParam String status) {

        return service.updateStatus(applicationId, status);
    }
}