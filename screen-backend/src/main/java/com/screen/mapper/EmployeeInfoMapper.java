package com.screen.mapper;

import com.screen.entity.EmployeeInfo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Map;

@Mapper
public interface EmployeeInfoMapper {

    List<EmployeeInfo> selectAll();

    EmployeeInfo selectById(@Param("id") Long id);

    List<EmployeeInfo> selectByPage(@Param("offset") int offset, @Param("limit") int limit);

    int selectCount();

    int insert(EmployeeInfo employeeInfo);

    int update(EmployeeInfo employeeInfo);

    int deleteById(@Param("id") Long id);

    int logicDelete(@Param("id") Long id);

    List<Map<String, Object>> selectDailyStats();

    List<Map<String, Object>> selectWeeklyStats();

    List<Map<String, Object>> selectMonthlyStats();
}
