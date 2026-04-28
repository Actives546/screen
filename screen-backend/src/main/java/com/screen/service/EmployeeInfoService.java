package com.screen.service;

import com.screen.entity.EmployeeInfo;

import java.util.List;
import java.util.Map;

public interface EmployeeInfoService {

    List<EmployeeInfo> findAll();

    EmployeeInfo findById(Long id);

    Map<String, Object> findByPage(int page, int size);

    boolean save(EmployeeInfo employeeInfo);

    boolean update(EmployeeInfo employeeInfo);

    boolean deleteById(Long id);

    boolean logicDelete(Long id);

    List<Map<String, Object>> getDailyStats();

    List<Map<String, Object>> getWeeklyStats();

    List<Map<String, Object>> getMonthlyStats();
}
