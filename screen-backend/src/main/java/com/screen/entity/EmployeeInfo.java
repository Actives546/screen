package com.screen.entity;

import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Date;

@Data
public class EmployeeInfo implements Serializable {
    private static final long serialVersionUID = 1L;

    private Long id;

    private Date recordTime;

    private String company;

    private Integer quantity;

    private LocalDateTime syncTime;

    private Integer isDeleted;
}
