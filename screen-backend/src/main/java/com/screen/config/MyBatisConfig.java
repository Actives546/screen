package com.screen.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@MapperScan("com.screen.mapper")
public class MyBatisConfig {
}
