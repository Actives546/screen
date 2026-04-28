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
                  <div class="stat-value">{{ overviewData.totalEmployees || 0 }}</div>
                  <div class="stat-label">职工总数</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon dept">
                  <el-icon><OfficeBuilding /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ overviewData.totalCompanies || 0 }}</div>
                  <div class="stat-label">公司数量</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon online">
                  <el-icon><Connection /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ overviewData.todayEmployees || 0 }}</div>
                  <div class="stat-label">今日人数</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon rate">
                  <el-icon><DataLine /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ overviewData.growthRate || '0%' }}</div>
                  <div class="stat-label">环比增长</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><PieChart /></el-icon></div>
            <span class="panel-title">公司分布</span>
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
        </div>

        <div class="center-bottom">
          <div class="stats-tabs">
            <el-radio-group v-model="statsType" size="small" @change="handleStatsTypeChange">
              <el-radio-button label="daily">日统计</el-radio-button>
              <el-radio-button label="weekly">周统计</el-radio-button>
              <el-radio-button label="monthly">月统计</el-radio-button>
            </el-radio-group>
          </div>
          <div class="stats-chart-container">
            <div class="stats-chart" ref="statsChartRef"></div>
          </div>
        </div>
      </div>

      <div class="panel-wrapper right-wrapper">
        <div class="panel">
          <div class="panel-header">
            <div class="panel-icon"><el-icon><Rank /></el-icon></div>
            <span class="panel-title">人员信息</span>
            <div class="panel-deco"></div>
          </div>
          <div class="panel-body table-panel">
            <el-table 
              :data="employeeList" 
              style="width: 100%" 
              size="small"
              :header-cell-style="{ background: 'rgba(0, 100, 180, 0.2)', color: '#00d4ff' }"
              :cell-style="{ color: 'rgba(255, 255, 255, 0.8)' }"
              v-loading="tableLoading"
            >
              <el-table-column prop="recordTime" label="时间" width="110" :formatter="formatDate" />
              <el-table-column prop="company" label="公司" min-width="100" show-overflow-tooltip />
              <el-table-column prop="quantity" label="数量" width="70">
                <template #default="{ row }">
                  <span class="quantity-value">{{ row.quantity }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="syncTime" label="同步时间" width="150" :formatter="formatDateTime" />
              <el-table-column prop="isDeleted" label="状态" width="60">
                <template #default="{ row }">
                  <el-tag :type="row.isDeleted === 1 ? 'danger' : 'success'" size="mini">
                    {{ row.isDeleted === 1 ? '已删' : '正常' }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
            <div class="pagination-wrapper">
              <el-pagination
                v-model:current-page="currentPage"
                v-model:page-size="pageSize"
                :page-sizes="[5, 10, 20]"
                :total="total"
                layout="prev, pager, next"
                small
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
              />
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
import { ref, onMounted, onUnmounted, nextTick, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { testApi } from '@/api/test'
import { provinceData, simplifiedChinaGeoJSON } from '@/api/map'
import { 
  getEmployeePage, 
  getDailyStats, 
  getWeeklyStats, 
  getMonthlyStats,
  getEmployeeList
} from '@/api/employee'

const currentTime = ref('')
const loading = ref(false)
const responseData = ref(null)
const connectionStatus = ref(false)

const mapRef = ref(null)
const leftChartRef = ref(null)
const rightChartRef = ref(null)
const statsChartRef = ref(null)

let mapChart = null
let leftChart = null
let rightChart = null
let statsChart = null
let timer = null

const employeeList = ref([])
const tableLoading = ref(false)
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)

const statsType = ref('daily')
const dailyStatsData = ref([])
const weeklyStatsData = ref([])
const monthlyStatsData = ref([])

const overviewData = ref({
  totalEmployees: 0,
  totalCompanies: 0,
  todayEmployees: 0,
  growthRate: '0%'
})

const companyData = computed(() => {
  const companyMap = new Map()
  employeeList.value.forEach(item => {
    const current = companyMap.get(item.company) || 0
    companyMap.set(item.company, current + item.quantity)
  })
  return Array.from(companyMap.entries()).map(([name, value]) => ({ name, value }))
})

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

const formatDate = (row) => {
  if (!row.recordTime) return ''
  const date = new Date(row.recordTime)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const formatDateTime = (row) => {
  if (!row.syncTime) return ''
  const date = new Date(row.syncTime)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

const initMapChart = () => {
  if (!mapRef.value) return

  echarts.registerMap('china', simplifiedChinaGeoJSON)
  
  mapChart = echarts.init(mapRef.value)

  const mapData = provinceData.map(item => ({
    name: item.name,
    value: item.value
  }))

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
      min: 100,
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
          fontSize: 9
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
        data: mapData
      }
    ]
  }

  mapChart.setOption(mapOption)
}

const initLeftChart = () => {
  if (!leftChartRef.value) return
  
  leftChart = echarts.init(leftChartRef.value)

  const colors = ['#00d4ff', '#0099ff', '#00cc99', '#ffcc00', '#ff6666', '#9966ff']
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 20, 60, 0.9)',
      borderColor: 'rgba(0, 212, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff' },
      formatter: '{b}: {c}人 ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 10
      },
      itemWidth: 8,
      itemHeight: 8
    },
    series: [
      {
        name: '公司分布',
        type: 'pie',
        radius: ['35%', '60%'],
        center: ['32%', '50%'],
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
        data: companyData.value.length > 0 ? companyData.value.map((item, index) => ({
          ...item,
          itemStyle: { color: colors[index % colors.length] }
        })) : [
          { value: 3500, name: '阿里巴巴', itemStyle: { color: '#00d4ff' } },
          { value: 2800, name: '腾讯科技', itemStyle: { color: '#0099ff' } },
          { value: 2200, name: '字节跳动', itemStyle: { color: '#00cc99' } },
          { value: 1800, name: '华为技术', itemStyle: { color: '#ffcc00' } },
          { value: 1500, name: '百度在线', itemStyle: { color: '#ff6666' } },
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
        name: '职工人数',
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
      }
    ]
  }

  rightChart.setOption(option)
}

const initStatsChart = () => {
  if (!statsChartRef.value) return
  
  statsChart = echarts.init(statsChartRef.value)
  updateStatsChart()
}

const updateStatsChart = () => {
  if (!statsChart) return

  let chartData = []
  let xAxisData = []
  let title = ''

  switch (statsType.value) {
    case 'daily':
      chartData = dailyStatsData.value.map(item => item.total_quantity || 0)
      xAxisData = dailyStatsData.value.map(item => {
        const date = new Date(item.stat_date)
        return `${date.getMonth() + 1}/${date.getDate()}`
      }).reverse()
      chartData = chartData.reverse()
      title = '日人员数量统计'
      break
    case 'weekly':
      chartData = weeklyStatsData.value.map(item => item.total_quantity || 0)
      xAxisData = weeklyStatsData.value.map((item, index) => `第${weeklyStatsData.value.length - index}周`).reverse()
      chartData = chartData.reverse()
      title = '周人员数量统计'
      break
    case 'monthly':
      chartData = monthlyStatsData.value.map(item => item.total_quantity || 0)
      xAxisData = monthlyStatsData.value.map(item => item.stat_month).reverse()
      chartData = chartData.reverse()
      title = '月人员数量统计'
      break
  }

  if (chartData.length === 0) {
    chartData = [12000, 15000, 13500, 18000, 16500, 20000, 19000]
    xAxisData = ['1月', '2月', '3月', '4月', '5月', '6月', '7月']
  }

  const option = {
    backgroundColor: 'transparent',
    title: {
      text: title,
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12
      },
      left: 'center',
      top: 5
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 20, 60, 0.9)',
      borderColor: 'rgba(0, 212, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff' },
      formatter: '{b}<br/>人员数量: {c}人'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '25%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLine: {
        lineStyle: { color: 'rgba(0, 212, 255, 0.3)' }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10,
        interval: 0
      }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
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
        name: '人员数量',
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 212, 255, 0.9)' },
            { offset: 1, color: 'rgba(0, 100, 180, 0.5)' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        emphasis: {
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 255, 255, 1)' },
              { offset: 1, color: 'rgba(0, 150, 220, 0.7)' }
            ])
          }
        },
        data: chartData
      }
    ]
  }

  statsChart.setOption(option, true)
}

const handleResize = () => {
  mapChart && mapChart.resize()
  leftChart && leftChart.resize()
  rightChart && rightChart.resize()
  statsChart && statsChart.resize()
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

const fetchEmployeeList = async () => {
  tableLoading.value = true
  try {
    const res = await getEmployeePage(currentPage.value, pageSize.value)
    employeeList.value = res.data.list || []
    total.value = res.data.total || 0
    
    const companies = new Set()
    let totalQty = 0
    employeeList.value.forEach(item => {
      companies.add(item.company)
      totalQty += item.quantity || 0
    })
    
    overviewData.value.totalEmployees = totalQty
    overviewData.value.totalCompanies = companies.size
  } catch (error) {
    console.error('获取人员信息失败:', error)
  } finally {
    tableLoading.value = false
  }
}

const fetchDailyStats = async () => {
  try {
    const res = await getDailyStats()
    dailyStatsData.value = res.data || []
    if (dailyStatsData.value.length > 0) {
      overviewData.value.todayEmployees = dailyStatsData.value[0].total_quantity || 0
      if (dailyStatsData.value.length > 1) {
        const today = dailyStatsData.value[0].total_quantity || 0
        const yesterday = dailyStatsData.value[1].total_quantity || 0
        const rate = yesterday > 0 ? ((today - yesterday) / yesterday * 100).toFixed(1) : '0'
        overviewData.value.growthRate = `${rate > 0 ? '+' : ''}${rate}%`
      }
    }
  } catch (error) {
    console.error('获取日统计数据失败:', error)
  }
}

const fetchWeeklyStats = async () => {
  try {
    const res = await getWeeklyStats()
    weeklyStatsData.value = res.data || []
  } catch (error) {
    console.error('获取周统计数据失败:', error)
  }
}

const fetchMonthlyStats = async () => {
  try {
    const res = await getMonthlyStats()
    monthlyStatsData.value = res.data || []
  } catch (error) {
    console.error('获取月统计数据失败:', error)
  }
}

const handleStatsTypeChange = () => {
  updateStatsChart()
}

const handleSizeChange = (val) => {
  pageSize.value = val
  fetchEmployeeList()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchEmployeeList()
}

watch(companyData, () => {
  if (leftChart) {
    initLeftChart()
  }
}, { deep: true })

onMounted(async () => {
  updateTime()
  timer = setInterval(updateTime, 1000)

  await nextTick()
  initMapChart()
  initLeftChart()
  initRightChart()
  initStatsChart()

  await fetchEmployeeList()
  await fetchDailyStats()
  await fetchWeeklyStats()
  await fetchMonthlyStats()
  
  updateStatsChart()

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
  statsChart && statsChart.dispose()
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
    overflow: hidden;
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

.table-panel {
  display: flex;
  flex-direction: column;
  padding: 10px;

  :deep(.el-table) {
    background: transparent;
    border: none;

    &::before {
      display: none;
    }

    th.el-table__cell {
      background: transparent !important;
    }

    td.el-table__cell {
      border-bottom: 1px solid rgba(0, 212, 255, 0.1);
    }

    .el-table__row:hover > td {
      background: rgba(0, 100, 180, 0.1) !important;
    }
  }

  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-top: 10px;

    :deep(.el-pagination) {
      .btn-prev,
      .btn-next,
      .el-pager li {
        background: rgba(0, 100, 180, 0.2);
        border: 1px solid rgba(0, 212, 255, 0.3);
        color: rgba(255, 255, 255, 0.7);

        &:hover,
        &.active {
          background: rgba(0, 212, 255, 0.3);
          color: #00d4ff;
        }
      }

      .btn-prev:disabled,
      .btn-next:disabled {
        background: rgba(0, 50, 100, 0.1);
        color: rgba(255, 255, 255, 0.3);
      }
    }
  }
}

.quantity-value {
  color: #00d4ff;
  font-weight: 600;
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
}

.center-bottom {
  height: 140px;
  background: linear-gradient(135deg, 
    rgba(0, 100, 180, 0.08) 0%, 
    rgba(0, 50, 100, 0.05) 100%);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 4px;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 10px 15px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  }

  .stats-tabs {
    display: flex;
    justify-content: flex-start;
    margin-bottom: 10px;

    :deep(.el-radio-group) {
      .el-radio-button__inner {
        background: rgba(0, 100, 180, 0.2);
        border: 1px solid rgba(0, 212, 255, 0.3);
        color: rgba(255, 255, 255, 0.7);
        font-size: 12px;
        padding: 6px 16px;

        &:hover {
          color: #00d4ff;
        }
      }

      .el-radio-button__orig-radio:checked + .el-radio-button__inner {
        background: linear-gradient(135deg, rgba(0, 212, 255, 0.5), rgba(0, 100, 180, 0.5));
        border-color: #00d4ff;
        color: #fff;
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
      }

      .el-radio-button:first-child .el-radio-button__inner {
        border-radius: 4px 0 0 4px;
      }

      .el-radio-button:last-child .el-radio-button__inner {
        border-radius: 0 4px 4px 0;
      }
    }
  }

  .stats-chart-container {
    flex: 1;
    min-height: 0;

    .stats-chart {
      width: 100%;
      height: 100%;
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
