package com.acadex.backend.dao.entity;

import java.sql.Timestamp;

import com.acadex.backend.common.constant.CommonConstant.Status;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "students")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(
        name = "user_id", 
        nullable = false, 
        unique = true)
    private Integer userId;

    @Column(
        name = "student_number", 
        nullable = false, 
        unique = true, 
        length = 20)
    private String studentNumber;

    @Column(
        name = "first_name", 
        nullable = false, 
        length = 100)
    private String firstName;

    @Column(
        name = "middle_name", 
        nullable = false, 
        length = 100)
    private String middleName;

    @Column(
        name = "last_name", 
        nullable = false, 
        length = 100)
    private String lastName;

    @Column(
        name = "course", 
        nullable = false, 
        length = 100)
    private String course;

    @Column(
        name = "year_level", 
        nullable = false)
    private Integer yearLevel;

    @Column(
        name = "section", 
        length = 50)
    private String section;

    @Column(
        name = "department", 
        length = 100)
    private String department;

    @Column(
        name = "date_enrolled", 
        nullable = false)
    private Timestamp dateEnrolled;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "status",
        nullable = false
    )
    private Status status;

        @Column(
        name = "created_at", 
        nullable = false, 
        updatable = false)
    private Timestamp createdAt;

    @Column(
        name = "updated_at",
        nullable = false)
    private Timestamp updatedAt;

    @Column(
        name = "is_deleted",
        nullable = false)
    private boolean deleted;
}
