package com.placement.placementeligibilitychecker.repository;

import com.placement.placementeligibilitychecker.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository
        extends JpaRepository<Application, Integer> {

    List<Application> findByStudentId(Integer studentId);

    List<Application> findByCompanyId(Integer companyId);

    Application findByStudentIdAndCompanyId(
            Integer studentId,
            Integer companyId
    );

    void deleteByCompany_Id(Integer companyId);

    long countByStudentId(Integer studentId);

    long countByStudentIdAndStatus(
            Integer studentId,
            String status
    );

    long countByCompanyId(Integer companyId);

    long countByCompanyIdAndStatus(
            Integer companyId,
            String status
    );

    List<Application> findByStatus(String status);
}