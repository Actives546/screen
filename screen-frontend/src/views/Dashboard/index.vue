<template>
  <div class="dashboard-container">
    <div class="bg-decoration">
      <div class="deco-line line-top"></div>
      <div class="deco-line line-bottom"></div>
      <div class="deco-corner corner-tl"></div>
      <div class="deco-corner corner-tr"></div>
      <div class="deco-corner corner-bl"></div>
      <div class="deco-corner corner-br"></div>
    </div>

    <header class="dashboard-header">
      <div class="header-deco left-deco"></div>
      <div class="header-title">
        <div class="title-icon">
          <el-icon size="36"><OfficeBuilding /></el-icon>
        </div>
        <h1>职工数据化大屏</h1>
        <div class="subtitle">EMPLOYEE DATA VISUALIZATION DASHBOARD</div>
      </div>
      <div class="header-info">
        <div class="info-item">
          <el-icon size="20"><Timer /></el-icon>
          <span class="info-value">{{ currentTime }}</span>
        </div>
        <div class="info-item" v-if="connectionStatus">
          <el-icon size="20" class="status-icon connected"><Connection /></el-icon>
          <span class="status-text">已连接</span>
        </div>
        <div class="info-item" v-else>
          <el-icon size="20" class="status-icon"><Connection /></el-icon>
          <span class="status-text">未连接</span>
        </div>
      </div>
      <div class="header-deco right-deco"></div>
    </header>

    <main class="dashboard-main">
      <div class="panel-wrapper left-wrapper">
        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><TrendCharts /></el-icon></div>
            <span class="panel-title">数据概览</span>
            <div class="panel-deco"></div>
          </div>
          <div class="panel-body">
            <div class="stat-card-group">
              <div class="stat-card">
                <div class="stat-icon people">
                  <el-icon><User /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">12,847</div>
                  <div class="stat-label">职工总数</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon dept">
                  <el-icon><OfficeBuilding /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">36</div>
                  <div class="stat-label">部门数量</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon online">
                  <el-icon><Connection /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">8,234</div>
                  <div class="stat-label">在线人数</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon rate">
                  <el-icon><DataLine /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">98.6%</div>
                  <div class="stat-label">出勤率</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><PieChart /></el-icon></div>
            <span class="panel-title">部门分布</span>
            <div class="panel-deco"></div>
          </div>
          <div class="panel-body">
            <div class="chart-placeholder" ref="leftChartRef"></div>
          </div>
        </div>
      </div>

      <div class="center-wrapper">
        <div class="center-panel">
          <div class="map-container" ref="mapRef"></div>
          <div class="map-overlay">
            <div class="map-title">
              <span>全国职工分布</span>
            </div>
            <div class="test-btn-wrapper">
              <el-button 
                type="primary" 
                class="test-btn"
                @click="handleTestConnection" 
                :loading="loading"
              >
                <el-icon><Connection /></el-icon>
                <span>测试连接</span>
              </el-button>
              <div class="connection-status" v-if="responseData">
                <el-tag type="success" effect="dark">
                  <el-icon><Check /></el-icon>
                  <span>连接成功</span>
                </el-tag>
              </div>
            </div>
          </div>
          
          <div class="map-legend" v-if="responseData">
            <div class="legend-item">
              <span class="legend-dot success"></span>
              <span class="legend-label">后端连接状态: 正常</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot info"></span>
              <span class="legend-label">响应时间: {{ responseData.timestamp }}</span>
            </div>
          </div>
        </div>

        <div class="center-bottom">
          <div class="quick-info">
            <div class="info-card">
              <div class="info-card-value">今日签到</div>
              <div class="info-card-number">9,847</div>
              <div class="info-card-trend up">
                <el-icon><ArrowUp /></el-icon>
                <span>2.3%</span>
              </div>
            </div>
            <div class="info-card">
              <div class="info-card-value">请假人数</div>
              <div class="info-card-number">128</div>
              <div class="info-card-trend down">
                <el-icon><ArrowDown /></el-icon>
                <span>5.1%</span>
              </div>
            </div>
            <div class="info-card">
              <div class="info-card-value">出差人数</div>
              <div class="info-card-number">356</div>
              <div class="info-card-trend up">
                <el-icon><ArrowUp /></el-icon>
                <span>1.8%</span>
              </div>
            </div>
            <div class="info-card">
              <div class="info-card-value">加班人数</div>
              <div class="info-card-number">2,145</div>
              <div class="info-card-trend up">
                <el-icon><ArrowUp /></el-icon>
                <span>8.6%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-wrapper right-wrapper">
        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><Rank /></el-icon></div>
            <span class="panel-title">实时动态</span>
            <div class="panel-deco"></div>
          </div>
          <div class="panel-body">
            <div class="activity-list">
              <div class="activity-item">
                <div class="activity-avatar"><el-icon><User /></el-icon></div>
                <div class="activity-content">
                  <div class="activity-title">张三 完成了月度报告</div>
                  <div class="activity-time">2分钟前</div>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-avatar success"><el-icon><Check /></el-icon></div>
                <div class="activity-content">
                  <div class="activity-title">技术部 新入职 3 名员工</div>
                  <div class="activity-time">15分钟前</div>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-avatar warning"><el-icon><Warning /></el-icon></div>
                <div class="activity-content">
                  <div class="activity-title">市场部 有 2 条待审批事项</div>
                  <div class="activity-time">30分钟前</div>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-avatar"><el-icon><User /></el-icon></div>
                <div class="activity-content">
                  <div class="activity-title">李四 申请了年假审批</div>
                  <div class="activity-time">1小时前</div>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-avatar success"><el-icon><Trophy /></el-icon></div>
                <div class="activity-content">
                  <div class="activity-title">销售部 本月目标达成率 120%</div>
                  <div class="activity-time">2小时前</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><DataAnalysis /></el-icon></div>
            <span class="panel-title">趋势分析</span>
            <div class="panel-deco"></div>
          </div>
          <div class="panel-body">
            <div class="chart-placeholder" ref="rightChartRef"></div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { testApi } from '@/api/test'

const currentTime = ref('')
const loading = ref(false)
const responseData = ref(null)
const connectionStatus = ref(false)

const mapRef = ref(null)
const leftChartRef = ref(null)
const rightChartRef = ref(null)

let mapChart = null
let leftChart = null
let rightChart = null
let timer = null

const chinaGeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: '北京', value: 1200 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[115.5, 39.5], [116.5, 39.5], [116.5, 40.5], [115.5, 40.5], [115.5, 39.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '上海', value: 1500 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[121.0, 30.7], [121.8, 30.7], [121.8, 31.5], [121.0, 31.5], [121.0, 30.7]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '广东', value: 2300 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[112.0, 22.0], [114.5, 22.0], [114.5, 23.8], [112.0, 23.8], [112.0, 22.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '江苏', value: 1800 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[118.5, 31.0], [120.5, 31.0], [120.5, 32.8], [118.5, 32.8], [118.5, 31.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '浙江', value: 1400 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[119.5, 29.0], [121.5, 29.0], [121.5, 30.5], [119.5, 30.5], [119.5, 29.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '四川', value: 950 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[103.5, 30.0], [105.5, 30.0], [105.5, 31.5], [103.5, 31.5], [103.5, 30.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '湖北', value: 880 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.0, 30.0], [115.0, 30.0], [115.0, 31.2], [113.0, 31.2], [113.0, 30.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '湖南', value: 760 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[112.0, 27.5], [113.5, 27.5], [113.5, 28.8], [112.0, 28.8], [112.0, 27.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '河南', value: 920 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.0, 33.5], [114.8, 33.5], [114.8, 34.8], [113.0, 34.8], [113.0, 33.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '山东', value: 1100 },
      geometry: {
        type: 'Polygon',
        coordinates: [[[117.0, 36.0], [118.5, 36.0], [118.5, 37.2], [117.0, 37.2], [117.0, 36.0]]]
      }
    }
  ]
}

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${year}-${month}-${day} ${hour}:${minute}:${second}`
}

const initMapChart = () => {
  if (!mapRef.value) return

  echarts.registerMap('china', chinaGeoJSON)
  
  mapChart = echarts.init(mapRef.value)

  const mapOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 20, 60, 0.9)',
      borderColor: 'rgba(0, 212, 255, 0.5)',
      borderWidth: 1,
      textStyle: {
        color: '#fff'
      },
      formatter: (params) => {
        return `${params.name}<br/>职工人数: ${params.value || 0} 人`
      }
    },
    visualMap: {
      min: 500,
      max: 2500,
      left: '5%',
      bottom: '5%',
      text: ['高', '低'],
      textStyle: {
        color: '#00d4ff'
      },
      inRange: {
        color: ['#0066aa', '#00aaff', '#00ffff']
      },
      calculable: true
    },
    series: [
      {
        name: '职工分布',
        type: 'map',
        map: 'china',
        roam: true,
        zoom: 1.2,
        scaleLimit: {
          min: 0.8,
          max: 3
        },
        label: {
          show: true,
          color: '#fff',
          fontSize: 10
        },
        itemStyle: {
          areaColor: 'rgba(0, 100, 180, 0.5)',
          borderColor: 'rgba(0, 212, 255, 0.6)',
          borderWidth: 1
        },
        emphasis: {
          itemStyle: {
            areaColor: 'rgba(0, 212, 255, 0.8)',
            shadowColor: 'rgba(0, 212, 255, 0.5)',
            shadowBlur: 20
          },
          label: {
            color: '#fff',
            fontWeight: 'bold'
          }
        },
        data: [
          { name: '北京', value: 1200 },
          { name: '上海', value: 1500 },
          { name: '广东', value: 2300 },
          { name: '江苏', value: 1800 },
          { name: '浙江', value: 1400 },
          { name: '四川', value: 950 },
          { name: '湖北', value: 880 },
          { name: '湖南', value: 760 },
          { name: '河南', value: 920 },
          { name: '山东', value: 1100 }
        ]
      },
      {
        name: '重点城市',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 2,
        rippleEffect: {
          brushType: 'stroke',
          scale: 4,
          period: 3
        },
        label: {
          show: true,
          position: 'right',
          formatter: '{b}',
          color: '#00ffff',
          fontSize: 11
        },
        itemStyle: {
          color: '#00ffff',
          shadowBlur: 10,
          shadowColor: '#00ffff'
        },
        data: [
          { name: '北京', value: [116.0, 40.0, 1200] },
          { name: '上海', value: [121.4, 31.2, 1500] },
          { name: '广州', value: [113.2, 23.1, 1300] },
          { name: '深圳', value: [114.1, 22.6, 1000] },
          { name: '杭州', value: [120.1, 30.2, 900] },
          { name: '成都', value: [104.1, 30.7, 800] },
          { name: '武汉', value: [114.3, 30.6, 750] }
        ]
      }
    ]
  }

  mapChart.setOption(mapOption)
}

const initLeftChart = () => {
  if (!leftChartRef.value) return
  
  leftChart = echarts.init(leftChartRef.value)

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 20, 60, 0.9)',
      borderColor: 'rgba(0, 212, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff' }
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11
      },
      itemWidth: 10,
      itemHeight: 10
    },
    series: [
      {
        name: '部门分布',
        type: 'pie',
        radius: ['35%', '65%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: 'rgba(0, 20, 60, 0.8)',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fff'
          }
        },
        data: [
          { value: 3500, name: '技术部', itemStyle: { color: '#00d4ff' } },
          { value: 2800, name: '市场部', itemStyle: { color: '#0099ff' } },
          { value: 2200, name: '销售部', itemStyle: { color: '#00cc99' } },
          { value: 1800, name: '行政部', itemStyle: { color: '#ffcc00' } },
          { value: 1500, name: '财务部', itemStyle: { color: '#ff6666' } },
          { value: 1047, name: '其他', itemStyle: { color: '#9966ff' } }
        ]
      }
    ]
  }

  leftChart.setOption(option)
}

const initRightChart = () => {
  if (!rightChartRef.value) return
  
  rightChart = echarts.init(rightChartRef.value)

  const xAxisData = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 20, 60, 0.9)',
      borderColor: 'rgba(0, 212, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xAxisData,
      axisLine: {
        lineStyle: { color: 'rgba(0, 212, 255, 0.3)' }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        lineStyle: { color: 'rgba(0, 212, 255, 0.1)' }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10
      }
    },
    series: [
      {
        name: '打卡人数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: 'rgba(0, 212, 255, 1)',
          width: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
            { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
          ])
        },
        itemStyle: {
          color: '#00d4ff'
        },
        data: [8200, 9100, 8600, 9400, 8900, 6200, 5100]
      },
      {
        name: '请假人数',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: 'rgba(255, 102, 102, 1)',
          width: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255, 102, 102, 0.2)' },
            { offset: 1, color: 'rgba(255, 102, 102, 0.05)' }
          ])
        },
        itemStyle: {
          color: '#ff6666'
        },
        data: [120, 95, 130, 85, 110, 260, 320]
      }
    ]
  }

  rightChart.setOption(option)
}

const handleResize = () => {
  mapChart && mapChart.resize()
  leftChart && leftChart.resize()
  rightChart && rightChart.resize()
}

const handleTestConnection = async () => {
  loading.value = true
  responseData.value = null
  try {
    const res = await testApi()
    responseData.value = res.data
    connectionStatus.value = true
    ElMessage.success('后端连接成功！')
  } catch (error) {
    connectionStatus.value = false
    ElMessage.error('后端连接失败，请检查后端服务是否启动')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  updateTime()
  timer = setInterval(updateTime, 1000)

  await nextTick()
  initMapChart()
  initLeftChart()
  initRightChart()

  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  mapChart && mapChart.dispose()
  leftChart && leftChart.dispose()
  rightChart && rightChart.dispose()
  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
.dashboard-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #06112e 0%, #081a3d 50%, #06112e 100%);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(ellipse at 30% 20%, rgba(0, 180, 255, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 80%, rgba(0, 100, 180, 0.06) 0%, transparent 40%),
      radial-gradient(ellipse at 50% 50%, rgba(0, 150, 220, 0.04) 0%, transparent 60%);
    pointer-events: none;
  }
}

.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;

  .deco-line {
    position: absolute;
    left: 2%;
    right: 2%;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent 0%, 
      rgba(0, 212, 255, 0.3) 20%, 
      rgba(0, 212, 255, 0.5) 50%, 
      rgba(0, 212, 255, 0.3) 80%, 
      transparent 100%);
  }

  .line-top {
    top: 90px;
  }

  .line-bottom {
    bottom: 20px;
  }

  .deco-corner {
    position: absolute;
    width: 30px;
    height: 30px;
    border: 2px solid rgba(0, 212, 255, 0.5);

    &.corner-tl {
      top: 15px;
      left: 15px;
      border-right: none;
      border-bottom: none;
    }

    &.corner-tr {
      top: 15px;
      right: 15px;
      border-left: none;
      border-bottom: none;
    }

    &.corner-bl {
      bottom: 15px;
      left: 15px;
      border-right: none;
      border-top: none;
    }

    &.corner-br {
      bottom: 15px;
      right: 15px;
      border-left: none;
      border-top: none;
    }
  }
}

.dashboard-header {
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0 40px;

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 3%;
    right: 3%;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent 0%, 
      rgba(0, 212, 255, 0.3) 30%, 
      rgba(0, 212, 255, 0.6) 50%, 
      rgba(0, 212, 255, 0.3) 70%, 
      transparent 100%);
  }

  .header-deco {
    position: absolute;
    top: 20px;
    width: 25%;
    height: 50px;

    &.left-deco {
      left: 2%;
      border-left: 2px solid rgba(0, 212, 255, 0.5);
      border-top: 2px solid rgba(0, 212, 255, 0.5);

      &::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: 0;
        width: 80%;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3));
      }
    }

    &.right-deco {
      right: 2%;
      border-right: 2px solid rgba(0, 212, 255, 0.5);
      border-top: 2px solid rgba(0, 212, 255, 0.5);

      &::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 80%;
        height: 1px;
        background: linear-gradient(270deg, transparent, rgba(0, 212, 255, 0.3));
      }
    }
  }

  .header-title {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;

    .title-icon {
      position: absolute;
      left: -60px;
      top: 50%;
      transform: translateY(-50%);
      color: #00d4ff;
      filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
    }

    h1 {
      font-size: 36px;
      font-weight: 700;
      margin: 0;
      background: linear-gradient(90deg, #00d4ff 0%, #00aaff 50%, #00d4ff 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
      letter-spacing: 12px;
      position: relative;

      &::before,
      &::after {
        content: '';
        position: absolute;
        top: 50%;
        width: 60px;
        height: 2px;
        background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5));
      }

      &::before {
        left: -80px;
      }

      &::after {
        right: -80px;
        transform: rotate(180deg);
      }
    }

    .subtitle {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
      letter-spacing: 8px;
      margin-top: 6px;
    }
  }

  .header-info {
    position: absolute;
    right: 5%;
    display: flex;
    gap: 30px;

    .info-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: rgba(255, 255, 255, 0.7);
      font-size: 14px;

      :deep(.el-icon) {
        color: #00d4ff;
      }

      .status-icon {
        &.connected {
          color: #00cc99;
          animation: pulse 2s infinite;
        }
      }

      .status-text {
        &.connected {
          color: #00cc99;
        }
      }
    }
  }
}

.dashboard-main {
  display: flex;
  padding: 15px 20px 20px;
  gap: 20px;
  height: calc(100% - 90px);
  box-sizing: border-box;
}

.panel-wrapper {
  width: 22%;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.panel {
  flex: 1;
  position: relative;
  background: linear-gradient(135deg, 
    rgba(0, 100, 180, 0.08) 0%, 
    rgba(0, 50, 100, 0.05) 50%,
    rgba(0, 80, 150, 0.08) 100%);
  border: 1px solid rgba(0, 212, 255, 0.15);

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 15px;
    height: 15px;
    border: 2px solid #00d4ff;
    box-sizing: border-box;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
  }

  .panel-header {
    height: 45px;
    display: flex;
    align-items: center;
    padding: 0 20px;
    position: relative;
    background: linear-gradient(90deg, 
      rgba(0, 212, 255, 0.15) 0%, 
      transparent 60%);

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 15px;
      right: 15px;
      height: 1px;
      background: linear-gradient(90deg, 
        rgba(0, 212, 255, 0.5) 0%, 
        rgba(0, 212, 255, 0.1) 100%);
    }

    .panel-icon {
      color: #00d4ff;
      margin-right: 10px;
      filter: drop-shadow(0 0 5px rgba(0, 212, 255, 0.5));
    }

    .panel-title {
      font-size: 15px;
      font-weight: 600;
      color: #00d4ff;
      letter-spacing: 2px;
    }

    .panel-deco {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
      width: 8px;
      height: 8px;
      background: #00d4ff;
      border-radius: 50%;
      box-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
      animation: blink 2s infinite;
    }
  }

  .panel-body {
    height: calc(100% - 45px);
    padding: 15px;
    box-sizing: border-box;
  }
}

.stat-card-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;

  .stat-card {
    flex: 1;
    display: flex;
    align-items: center;
    padding: 12px 15px;
    background: linear-gradient(90deg, 
      rgba(0, 212, 255, 0.08) 0%, 
      rgba(0, 100, 180, 0.05) 100%);
    border: 1px solid rgba(0, 212, 255, 0.1);
    border-radius: 4px;
    transition: all 0.3s;

    &:hover {
      border-color: rgba(0, 212, 255, 0.4);
      background: linear-gradient(90deg, 
        rgba(0, 212, 255, 0.12) 0%, 
        rgba(0, 100, 180, 0.08) 100%);
    }

    .stat-icon {
      width: 40px;
      height: 40px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;

      :deep(.el-icon) {
        font-size: 20px;
        color: #fff;
      }

      &.people {
        background: linear-gradient(135deg, #00d4ff, #0088cc);
      }

      &.dept {
        background: linear-gradient(135deg, #00cc99, #009966);
      }

      &.online {
        background: linear-gradient(135deg, #ffcc00, #ff9900);
      }

      &.rate {
        background: linear-gradient(135deg, #9966ff, #6633cc);
      }
    }

    .stat-info {
      display: flex;
      flex-direction: column;

      .stat-value {
        font-size: 20px;
        font-weight: 700;
        color: #fff;
        text-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
      }

      .stat-label {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
        margin-top: 2px;
      }
    }
  }
}

.chart-placeholder {
  width: 100%;
  height: 100%;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  overflow: hidden;

  .activity-item {
    display: flex;
    align-items: center;
    padding: 10px;
    background: rgba(0, 50, 100, 0.2);
    border-radius: 4px;
    border-left: 3px solid rgba(0, 212, 255, 0.5);
    transition: all 0.3s;

    &:hover {
      background: rgba(0, 80, 150, 0.25);
      border-left-color: #00d4ff;
    }

    .activity-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(0, 100, 180, 0.3));
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;

      :deep(.el-icon) {
        color: #00d4ff;
        font-size: 16px;
      }

      &.success {
        background: linear-gradient(135deg, rgba(0, 204, 153, 0.3), rgba(0, 153, 102, 0.3));

        :deep(.el-icon) {
          color: #00cc99;
        }
      }

      &.warning {
        background: linear-gradient(135deg, rgba(255, 204, 0, 0.3), rgba(255, 153, 0, 0.3));

        :deep(.el-icon) {
          color: #ffcc00;
        }
      }
    }

    .activity-content {
      flex: 1;

      .activity-title {
        font-size: 13px;
        color: rgba(255, 255, 255, 0.9);
      }

      .activity-time {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.4);
        margin-top: 3px;
      }
    }
  }
}

.center-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.center-panel {
  flex: 1;
  position: relative;
  background: linear-gradient(135deg, 
    rgba(0, 80, 150, 0.06) 0%, 
    rgba(0, 40, 80, 0.04) 50%,
    rgba(0, 80, 150, 0.06) 100%);
  border: 1px solid rgba(0, 212, 255, 0.15);

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid #00d4ff;
    box-sizing: border-box;
    z-index: 10;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
  }

  .map-container {
    width: 100%;
    height: 100%;
  }

  .map-overlay {
    position: absolute;
    top: 15px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0 20px;
    pointer-events: none;

    .map-title {
      font-size: 18px;
      font-weight: 600;
      color: #00d4ff;
      letter-spacing: 4px;
      text-shadow: 0 0 15px rgba(0, 212, 255, 0.5);
      padding: 8px 20px;
      background: rgba(0, 20, 60, 0.8);
      border: 1px solid rgba(0, 212, 255, 0.3);
      border-radius: 4px;
    }

    .test-btn-wrapper {
      display: flex;
      align-items: center;
      gap: 15px;
      pointer-events: auto;

      .test-btn {
        background: linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(0, 100, 180, 0.3));
        border: 1px solid rgba(0, 212, 255, 0.5);
        color: #00d4ff;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.3s;

        &:hover {
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.5), rgba(0, 100, 180, 0.5));
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
        }
      }

      .connection-status {
        :deep(.el-tag) {
          background: rgba(0, 204, 153, 0.2);
          border-color: rgba(0, 204, 153, 0.5);
          color: #00cc99;
          display: flex;
          align-items: center;
          gap: 5px;
        }
      }
    }
  }

  .map-legend {
    position: absolute;
    bottom: 20px;
    left: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 16px;
    background: rgba(0, 20, 60, 0.85);
    border: 1px solid rgba(0, 212, 255, 0.3);
    border-radius: 4px;

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.7);
    }

    .legend-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;

      &.success {
        background: #00cc99;
        box-shadow: 0 0 8px rgba(0, 204, 153, 0.8);
      }

      &.info {
        background: #00d4ff;
        box-shadow: 0 0 8px rgba(0, 212, 255, 0.8);
      }
    }
  }
}

.center-bottom {
  height: 90px;

  .quick-info {
    display: flex;
    gap: 15px;
    height: 100%;

    .info-card {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, 
        rgba(0, 212, 255, 0.08) 0%, 
        rgba(0, 100, 180, 0.05) 100%);
      border: 1px solid rgba(0, 212, 255, 0.15);
      border-radius: 4px;
      position: relative;
      overflow: hidden;
      transition: all 0.3s;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #00d4ff, transparent);
      }

      &:hover {
        border-color: rgba(0, 212, 255, 0.4);
        background: linear-gradient(135deg, 
          rgba(0, 212, 255, 0.12) 0%, 
          rgba(0, 100, 180, 0.08) 100%);
      }

      .info-card-value {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
        letter-spacing: 2px;
      }

      .info-card-number {
        font-size: 24px;
        font-weight: 700;
        color: #fff;
        text-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
        margin: 4px 0;
      }

      .info-card-trend {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;

        &.up {
          color: #00cc99;
        }

        &.down {
          color: #ff6666;
        }
      }
    }
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
</style>
