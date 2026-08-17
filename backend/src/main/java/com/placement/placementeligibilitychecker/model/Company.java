package com.placement.placementeligibilitychecker.model;

import jakarta.persistence.*;

@Entity
@Table(name = "company")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String companyName;
    private String role;
    private double packageAmount; // e.g., 6.5 (LPA)
    private String department;    // Target Department (e.g., CSE, ECE, ALL)
    private double minCgpa;        // Cutoff CGPA
    private String driveDate;     // Interview Date
    private String location;      // Work Location

    // Default Constructor (Required by JPA/Hibernate)
    public Company() {
    }

    // Parameterized Constructor
    public Company(Integer id, String companyName, String role, double packageAmount, String department, double minCgpa, String driveDate, String location) {
        this.id = id;
        this.companyName = companyName;
        this.role = role;
        this.packageAmount = packageAmount;
        this.department = department;
        this.minCgpa = minCgpa;
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public double getPackageAmount() {
        return packageAmount;
    }

    public void setPackageAmount(double packageAmount) {
        this.packageAmount = packageAmount;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public double getMinCgpa() {
        return minCgpa;
    }

    public void setMinCgpa(double minCgpa) {
        this.minCgpa = minCgpa;
    }

    public String getDriveDate() {
        return driveDate;
    }

    public void setDriveDate(String driveDate) {
        this.driveDate = driveDate;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}