package com.screen.controller;

import com.screen.common.Result;
import com.screen.entity.EmployeeInfo;
import com.screen.service.EmployeeInfoService;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Api(tags = "人员信息管理")
@RestController
@RequestMapping("/api/employee")
public class EmployeeInfoController {

    @Autowired
    private EmployeeInfoService employeeInfoService;

    @ApiOperation("获取所有人员信息")
    @GetMapping("/list")
    public Result<List<EmployeeInfo>> list() {
        List<EmployeeInfo> list = employeeInfoService.findAll();
        return Result.success(list);
    }

    @ApiOperation("分页获取人员信息")
    @GetMapping("/page")
    public Result<Map<String, Object>> page(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size) {
        Map<String, Object> result = employeeInfoService.findByPage(page, size);
        return Result.success(result);
    }

    @ApiOperation("根据ID获取人员信息")
    @GetMapping("/{id}")
    public Result<EmployeeInfo> getById(@PathVariable Long id) {
        EmployeeInfo employeeInfo = employeeInfoService.findById(id);
        if (employeeInfo == null) {
            return Result.error("数据不存在");
        }
        return Result.success(employeeInfo);
    }

    @ApiOperation("新增人员信息")
    @PostMapping
    public Result<Boolean> save(@RequestBody EmployeeInfo employeeInfo) {
        boolean success = employeeInfoService.save(employeeInfo);
        return success ? Result.success(true) : Result.error("保存失败");
    }

    @ApiOperation("更新人员信息")
    @PutMapping
    public Result<Boolean> update(@RequestBody EmployeeInfo employeeInfo) {
        boolean success = employeeInfoService.update(employeeInfo);
        return success ? Result.success(true) : Result.error("更新失败");
    }

    @ApiOperation("逻辑删除人员信息")
    @DeleteMapping("/{id}")
    public Result<Boolean> delete(@PathVariable Long id) {
        boolean success = employeeInfoService.logicDelete(id);
        return success ? Result.success(true) : Result.error("删除失败");
    }

    @ApiOperation("获取日统计数据")
    @GetMapping("/stats/daily")
    public Result<List<Map<String, Object>>> getDailyStats() {
        List<Map<String, Object>> stats = employeeInfoService.getDailyStats();
        return Result.success(stats);
    }

    @ApiOperation("获取周统计数据")
    @GetMapping("/stats/weekly")
    public Result<List<Map<String, Object>>> getWeeklyStats() {
        List<Map<String, Object>> stats = employeeInfoService.getWeeklyStats();
        return Result.success(stats);
    }

    @ApiOperation("获取月统计数据")
    @GetMapping("/stats/monthly")
    public Result<List<Map<String, Object>>> getMonthlyStats() {
        List<Map<String, Object>> stats = employeeInfoService.getMonthlyStats();
        return Result.success(stats);
    }
}
