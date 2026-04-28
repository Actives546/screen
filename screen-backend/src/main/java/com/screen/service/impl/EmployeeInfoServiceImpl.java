package com.screen.service.impl;

import com.screen.entity.EmployeeInfo;
import com.screen.mapper.EmployeeInfoMapper;
import com.screen.service.EmployeeInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class EmployeeInfoServiceImpl implements EmployeeInfoService {

    @Autowired
    private EmployeeInfoMapper employeeInfoMapper;

    @Override
    public List<EmployeeInfo> findAll() {
        return employeeInfoMapper.selectAll();
    }

    @Override
    public EmployeeInfo findById(Long id) {
        return employeeInfoMapper.selectById(id);
    }

    @Override
    public Map<String, Object> findByPage(int page, int size) {
        int offset = (page - 1) * size;
        List<EmployeeInfo> list = employeeInfoMapper.selectByPage(offset, size);
        int total = employeeInfoMapper.selectCount();
        
        Map<String, Object> result = new HashMap<>();
        result.put("list", list);
        result.put("total", total);
        result.put("page", page);
        result.put("size", size);
        return result;
    }

    @Override
    public boolean save(EmployeeInfo employeeInfo) {
        employeeInfo.setSyncTime(LocalDateTime.now());
        employeeInfo.setIsDeleted(0);
        return employeeInfoMapper.insert(employeeInfo) > 0;
    }

    @Override
    public boolean update(EmployeeInfo employeeInfo) {
        employeeInfo.setSyncTime(LocalDateTime.now());
        return employeeInfoMapper.update(employeeInfo) > 0;
    }

    @Override
    public boolean deleteById(Long id) {
        return employeeInfoMapper.deleteById(id) > 0;
    }

    @Override
    public boolean logicDelete(Long id) {
        return employeeInfoMapper.logicDelete(id) > 0;
    }

    @Override
    public List<Map<String, Object>> getDailyStats() {
        return employeeInfoMapper.selectDailyStats();
    }

    @Override
    public List<Map<String, Object>> getWeeklyStats() {
        return employeeInfoMapper.selectWeeklyStats();
    }

    @Override
    public List<Map<String, Object>> getMonthlyStats() {
        return employeeInfoMapper.selectMonthlyStats();
    }
}
