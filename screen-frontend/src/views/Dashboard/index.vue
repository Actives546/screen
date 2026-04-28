<template>
  <div class="dashboard-container">
    <div class="bg-layer">
      <div class="bg-glow top-glow"></div>
      <div class="bg-glow bottom-glow"></div>
      <div class="bg-glow left-glow"></div>
      <div class="bg-glow right-glow"></div>
      <div class="bg-grid"></div>
    </div>

    <div class="corner-deco">
      <div class="deco-tl"><div class="line-h"></div><div class="line-v"></div></div>
      <div class="deco-tr"><div class="line-h"></div><div class="line-v"></div></div>
      <div class="deco-bl"><div class="line-h"></div><div class="line-v"></div></div>
      <div class="deco-br"><div class="line-h"></div><div class="line-v"></div></div>
    </div>

    <header class="dashboard-header">
      <div class="header-content">
        <div class="header-icon">
          <div class="icon-ring"></div>
          <el-icon size="36"><DataAnalysis /></el-icon>
        </div>
        <div class="header-text">
          <h1 class="main-title">职工数据可视化管控平台</h1>
          <div class="subtitle">EMPLOYEE DATA VISUALIZATION CONTROL CENTER</div>
        </div>
        <div class="header-time">
          <div class="time-label">当前时间</div>
          <div class="time-value">{{ currentTime }}</div>
        </div>
      </div>
    </header>

    <main class="dashboard-main">
      <div class="panel-group left-group">
        <div class="data-panel overview-panel">
          <div class="panel-title-bar">
            <div class="title-icon"><el-icon><TrendCharts /></el-icon></div>
            <span class="title-text">核心指标监控</span>
          </div>
          <div class="panel-content">
            <div class="metric-grid">
              <div class="metric-card primary">
                <div class="metric-icon"><el-icon><User /></el-icon></div>
                <div class="metric-info">
                  <div class="metric-value">{{ formatNumber(overviewData.totalEmployees) }}</div>
                  <div class="metric-label">职工总数</div>
                </div>
              </div>
              <div class="metric-card success">
                <div class="metric-icon"><el-icon><OfficeBuilding /></el-icon></div>
                <div class="metric-info">
                  <div class="metric-value">{{ overviewData.totalCompanies }}</div>
                  <div class="metric-label">公司数量</div>
                </div>
              </div>
              <div class="metric-card warning">
                <div class="metric-icon"><el-icon><Connection /></el-icon></div>
                <div class="metric-info">
                  <div class="metric-value">{{ formatNumber(overviewData.todayEmployees) }}</div>
                  <div class="metric-label">今日在岗</div>
                </div>
              </div>
              <div class="metric-card info">
                <div class="metric-icon"><el-icon><DataLine /></el-icon></div>
                <div class="metric-info">
                  <div class="metric-value">{{ overviewData.growthRate }}</div>
                  <div class="metric-label">环比增长</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="data-panel chart-panel">
          <div class="panel-title-bar">
            <div class="title-icon"><el-icon><PieChart /></el-icon></div>
            <span class="title-text">公司人员分布</span>
          </div>
          <div class="panel-content chart-content">
            <div class="chart-wrapper" ref="pieChartRef"></div>
          </div>
        </div>
      </div>

      <div class="center-group">
        <div class="map-container">
          <div class="map-title-overlay">
            <div class="map-title-text">
              <span class="title-icon-circle"></span>
              全国职工分布热力图
            </div>
            <div class="map-stats">
              <div class="stat-item">
                <span class="stat-value">{{ formatNumber(overviewData.totalEmployees) }}</span>
                <span class="stat-label">总人数</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-value">{{ overviewData.totalCompanies }}</span>
                <span class="stat-label">覆盖公司</span>
              </div>
            </div>
          </div>
          <div class="map-legend-overlay">
            <div class="legend-title">人数分布</div>
            <div class="legend-gradient-bar">
              <div class="gradient-fill"></div>
            </div>
            <div class="legend-labels">
              <span>低</span><span>高</span>
            </div>
          </div>
          <div class="map-wrapper" ref="mapRef"></div>
        </div>

        <div class="stats-container">
          <div class="stats-header">
            <div class="stats-left">
              <span class="stats-icon"><el-icon><DataAnalysis /></el-icon></span>
              <span class="stats-label">人员数量趋势分析</span>
            </div>
            <div class="stats-tabs">
              <div class="tab-item" :class="{ active: statsType === 'daily' }" @click="statsType = 'daily'">
                <span class="tab-dot"></span>日统计
              </div>
              <div class="tab-item" :class="{ active: statsType === 'weekly' }" @click="statsType = 'weekly'">
                <span class="tab-dot"></span>周统计
              </div>
              <div class="tab-item" :class="{ active: statsType === 'monthly' }" @click="statsType = 'monthly'">
                <span class="tab-dot"></span>月统计
              </div>
            </div>
          </div>
          <div class="stats-chart" ref="statsChartRef"></div>
        </div>
      </div>

      <div class="panel-group right-group">
        <div class="data-panel table-panel">
          <div class="panel-title-bar">
            <div class="title-icon"><el-icon><Document /></el-icon></div>
            <span class="title-text">人员信息明细表</span>
          </div>
          <div class="panel-content table-content">
            <el-table :data="employeeList" style="width: 100%" size="small" v-loading="tableLoading" stripe>
              <el-table-column label="序号" width="50" align="center">
                <template #default="{ $index }">
                  <span class="index-num">{{ $index + 1 + (currentPage - 1) * pageSize }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="recordTime" label="时间" width="90" align="center">
                <template #default="{ row }">
                  <span class="date-text">{{ formatShortDate(row.recordTime) }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="company" label="公司" min-width="90" show-overflow-tooltip>
                <template #default="{ row }">
                  <el-tag size="small" class="company-tag">{{ row.company }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="quantity" label="数量" width="65" align="center">
                <template #default="{ row }">
                  <span class="quantity-num">{{ formatNumber(row.quantity) }}</span>
                </template>
              </el-table-column>
            </el-table>
            <div class="custom-pagination">
              <div class="page-info">共 <span class="page-highlight">{{ total }}</span> 条数据</div>
              <div class="page-buttons">
                <el-button size="small" :disabled="currentPage === 1" @click="currentPage > 1 && handleCurrentChange(currentPage - 1)" class="page-btn">
                  <el-icon><ArrowLeft /></el-icon>
                </el-button>
                <span class="page-number-box">
                  <span class="page-current">{{ currentPage }}</span>
                  <span class="page-sep">/</span>
                  <span class="page-total">{{ Math.ceil(total / pageSize) || 1 }}</span>
                </span>
                <el-button size="small" :disabled="currentPage >= Math.ceil(total / pageSize)" @click="currentPage < Math.ceil(total / pageSize) && handleCurrentChange(currentPage + 1)" class="page-btn">
                  <el-icon><ArrowRight /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="data-panel trend-panel">
          <div class="panel-title-bar">
            <div class="title-icon"><el-icon><TrendCharts /></el-icon></div>
            <span class="title-text">周打卡趋势</span>
          </div>
          <div class="panel-content chart-content">
            <div class="chart-wrapper" ref="lineChartRef"></div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed, watch } from 'vue'
import * as echarts from 'echarts'
import chinaGeoJSON from '@/assets/china.json'
import { provinceData } from '@/api/map'
import { getEmployeePage, getDailyStats, getWeeklyStats, getMonthlyStats } from '@/api/employee'

const currentTime = ref('')
const tableLoading = ref(false)
const employeeList = ref([])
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

const mapRef = ref(null)
const pieChartRef = ref(null)
const lineChartRef = ref(null)
const statsChartRef = ref(null)

let mapChart = null
let pieChart = null
let lineChart = null
let statsChart = null
let timer = null
let resizeTimer = null

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${year}年${month}月${day}日 ${hour}:${minute}:${second}`
}

const formatNumber = (num) => {
  if (!num) return '0'
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

const formatShortDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const companyData = computed(() => {
  const companyMap = new Map()
  employeeList.value.forEach(item => {
    const current = companyMap.get(item.company) || 0
    companyMap.set(item.company, current + (item.quantity || 0))
  })
  return Array.from(companyMap.entries()).map(([name, value]) => ({ name, value }))
})

const chartColors = ['#00f5ff', '#00a5ff', '#00d4aa', '#ffd500', '#ff6b6b', '#9d65ff', '#ff85c0', '#00c48f']

const initMapChart = () => {
  if (!mapRef.value) return
  const mapDom = mapRef.value
  if (!mapDom.clientWidth || !mapDom.clientHeight) {
    setTimeout(initMapChart, 100)
    return
  }

  echarts.registerMap('china', chinaGeoJSON)
  
  if (mapChart) mapChart.dispose()
  mapChart = echarts.init(mapDom, 'dark')

  const mapData = provinceData.map(item => ({
    name: item.name.replace('省', '').replace('市', '').replace('自治区', '').replace('壮族自治区', '').replace('维吾尔自治区', '').replace('回族自治区', '').replace('特别行政区', ''),
    value: item.value
  }))

  const effectScatterData = [
    { name: '北京', value: [116.46, 40.0, 1200] },
    { name: '上海', value: [121.48, 31.22, 1500] },
    { name: '广州', value: [113.23, 23.16, 1300] },
    { name: '深圳', value: [114.07, 22.62, 1000] },
    { name: '杭州', value: [120.19, 30.26, 900] },
    { name: '成都', value: [104.06, 30.67, 800] },
    { name: '武汉', value: [114.31, 30.52, 750] },
    { name: '南京', value: [118.78, 32.04, 700] },
    { name: '西安', value: [108.95, 34.27, 650] },
    { name: '重庆', value: [106.54, 29.59, 680] }
  ]

  const mapOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(8, 16, 32, 0.95)',
      borderColor: 'rgba(0, 245, 255, 0.5)',
      borderWidth: 1,
      padding: [14, 18],
      textStyle: { color: '#fff', fontSize: 13 },
      formatter: (params) => {
        if (params.seriesType === 'effectScatter') {
          return `<div style="font-weight:600;margin-bottom:8px;color:#00f5ff;">${params.name}</div>
                  <div>职工人数: <span style="color:#00f5ff;font-weight:600;">${formatNumber(params.value[2] || 0)}</span> 人</div>`
        }
        return `<div style="font-weight:600;margin-bottom:8px;color:#00f5ff;">${params.name}</div>
                <div>职工人数: <span style="color:#00f5ff;font-weight:600;">${formatNumber(params.value || 0)}</span> 人</div>`
      }
    },
    visualMap: {
      show: false,
      min: 100,
      max: 2500,
      inRange: {
        color: [
          'rgba(0, 40, 80, 0.5)',
          'rgba(0, 70, 130, 0.6)',
          'rgba(0, 100, 170, 0.7)',
          'rgba(0, 150, 220, 0.8)',
          'rgba(0, 200, 240, 0.9)',
          'rgba(0, 245, 255, 1)'
        ]
      }
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.12,
      center: [105, 36],
      scaleLimit: { min: 0.6, max: 4 },
      label: {
        show: true,
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: 11,
        fontWeight: 500,
        fontFamily: 'Microsoft YaHei'
      },
      itemStyle: {
        areaColor: {
          type: 'radial',
          x: 0.5,
          y: 0.5,
          r: 0.8,
          colorStops: [
            { offset: 0, color: 'rgba(0, 100, 180, 0.3)' },
            { offset: 1, color: 'rgba(0, 50, 100, 0.15)' }
          ]
        },
        borderColor: 'rgba(0, 245, 255, 0.35)',
        borderWidth: 1.5,
        shadowColor: 'rgba(0, 245, 255, 0.1)',
        shadowBlur: 20
      },
      emphasis: {
        itemStyle: {
          areaColor: 'rgba(0, 245, 255, 0.25)',
          borderColor: 'rgba(0, 245, 255, 0.9)',
          borderWidth: 2.5,
          shadowColor: 'rgba(0, 245, 255, 0.5)',
          shadowBlur: 25
        },
        label: {
          color: '#00f5ff',
          fontWeight: 700,
          fontSize: 13,
          textShadow: '0 0 10px rgba(0, 245, 255, 0.5)'
        }
      }
    },
    series: [
      {
        name: '职工分布',
        type: 'map',
        map: 'china',
        geoIndex: 0,
        data: mapData
      },
      {
        name: '主要城市',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        symbolSize: (val) => Math.max(10, Math.min(22, val[2] / 80)),
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 5,
          period: 3.5,
          color: 'rgba(0, 245, 255, 0.6)'
        },
        itemStyle: {
          color: '#00f5ff',
          shadowBlur: 18,
          shadowColor: '#00f5ff',
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          position: 'right',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: 10,
          formatter: '{b}'
        },
        data: effectScatterData
      }
    ]
  }

  mapChart.setOption(mapOption, true)
}

const initPieChart = () => {
  if (!pieChartRef.value) return
  const dom = pieChartRef.value
  if (!dom.clientWidth || !dom.clientHeight) {
    setTimeout(initPieChart, 100)
    return
  }

  if (pieChart) pieChart.dispose()
  pieChart = echarts.init(dom, 'dark')

  const data = companyData.value.length > 0 ? companyData.value : [
    { name: '阿里巴巴', value: 3500 },
    { name: '腾讯科技', value: 2800 },
    { name: '字节跳动', value: 2200 },
    { name: '华为技术', value: 1800 },
    { name: '百度在线', value: 1500 },
    { name: '其他', value: 1047 }
  ]

  const totalVal = data.reduce((sum, item) => sum + item.value, 0)

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(8, 16, 32, 0.95)',
      borderColor: 'rgba(0, 245, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff', fontSize: 12 },
      formatter: (params) => {
        const percent = ((params.value / totalVal) * 100).toFixed(1)
        return `<div style="font-weight:600;margin-bottom:6px;color:${params.color};">${params.name}</div>
                <div>人数: ${formatNumber(params.value)} (${percent}%)</div>`
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: '2%',
      top: 'center',
      itemGap: 10,
      itemWidth: 12,
      itemHeight: 12,
      textStyle: { color: 'rgba(255, 255, 255, 0.75)', fontSize: 11 }
    },
    series: [{
      name: '公司分布',
      type: 'pie',
      radius: ['38%', '65%'],
      center: ['30%', '50%'],
      itemStyle: { borderRadius: 8, borderColor: 'rgba(8, 16, 32, 0.9)', borderWidth: 3 },
      label: { show: false },
      emphasis: {
        scale: true,
        scaleSize: 10,
        itemStyle: { shadowBlur: 30, shadowColor: 'rgba(0, 245, 255, 0.6)' }
      },
      data: data.map((item, index) => ({
        ...item,
        itemStyle: { color: chartColors[index % chartColors.length] }
      }))
    }]
  }

  pieChart.setOption(option, true)
}

const initLineChart = () => {
  if (!lineChartRef.value) return
  const dom = lineChartRef.value
  if (!dom.clientWidth || !dom.clientHeight) {
    setTimeout(initLineChart, 100)
    return
  }

  if (lineChart) lineChart.dispose()
  lineChart = echarts.init(dom, 'dark')

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(8, 16, 32, 0.95)',
      borderColor: 'rgba(0, 245, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff', fontSize: 12 }
    },
    grid: { left: '10%', right: '8%', bottom: '15%', top: '12%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: { lineStyle: { color: 'rgba(0, 245, 255, 0.25)', width: 2 } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.65)', fontSize: 11 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 245, 255, 0.1)', type: 'dashed' } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.55)', fontSize: 10 }
    },
    series: [{
      name: '打卡人数',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 9,
      lineStyle: { color: '#00f5ff', width: 3, shadowColor: 'rgba(0, 245, 255, 0.6)', shadowBlur: 12 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 245, 255, 0.4)' },
          { offset: 1, color: 'rgba(0, 245, 255, 0.02)' }
        ])
      },
      itemStyle: { color: '#00f5ff', borderColor: '#fff', borderWidth: 2, shadowBlur: 10, shadowColor: '#00f5ff' },
      data: [8200, 9100, 8600, 9400, 8900, 6200, 5100]
    }]
  }

  lineChart.setOption(option, true)
}

const initStatsChart = () => {
  if (!statsChartRef.value) return
  const dom = statsChartRef.value
  if (!dom.clientWidth || !dom.clientHeight) {
    setTimeout(initStatsChart, 100)
    return
  }

  if (statsChart) statsChart.dispose()
  statsChart = echarts.init(dom, 'dark')
  updateStatsChart()
}

const updateStatsChart = () => {
  if (!statsChart) return

  let chartData = []
  let xAxisData = []

  switch (statsType.value) {
    case 'daily':
      chartData = dailyStatsData.value.map(item => item.total_quantity || 0).reverse()
      xAxisData = dailyStatsData.value.map(item => {
        const date = new Date(item.stat_date)
        return `${date.getMonth() + 1}/${date.getDate()}`
      }).reverse()
      break
    case 'weekly':
      chartData = weeklyStatsData.value.map(item => item.total_quantity || 0).reverse()
      xAxisData = weeklyStatsData.value.map((_, i) => `第${weeklyStatsData.value.length - i}周`).reverse()
      break
    case 'monthly':
      chartData = monthlyStatsData.value.map(item => item.total_quantity || 0).reverse()
      xAxisData = monthlyStatsData.value.map(item => {
        const parts = item.stat_month.split('-')
        return `${parts[0].slice(2)}/${parts[1]}`
      }).reverse()
      break
  }

  if (chartData.length === 0) {
    chartData = [12500, 14200, 13800, 15600, 17200, 16800, 18500, 19200, 17800, 20500, 19800, 21500]
    xAxisData = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  }

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(8, 16, 32, 0.95)',
      borderColor: 'rgba(0, 245, 255, 0.5)',
      borderWidth: 1,
      textStyle: { color: '#fff', fontSize: 12 }
    },
    grid: { left: '5%', right: '4%', bottom: '18%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLine: { lineStyle: { color: 'rgba(0, 245, 255, 0.25)', width: 2 } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.65)', fontSize: 10 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 245, 255, 0.08)', type: 'dashed' } },
      axisLabel: { color: 'rgba(255, 255, 255, 0.55)', fontSize: 9 }
    },
    series: [{
      name: '人员数量',
      type: 'bar',
      barWidth: xAxisData.length > 10 ? '50%' : '42%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 245, 255, 1)' },
          { offset: 1, color: 'rgba(0, 100, 180, 0.5)' }
        ]),
        borderRadius: [6, 6, 0, 0],
        shadowColor: 'rgba(0, 245, 255, 0.3)',
        shadowBlur: 8
      },
      data: chartData
    }]
  }

  statsChart.setOption(option, true)
}

const handleResize = () => {
  if (resizeTimer) clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => {
    mapChart && mapChart.resize()
    pieChart && pieChart.resize()
    lineChart && lineChart.resize()
    statsChart && statsChart.resize()
  }, 200)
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

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchEmployeeList()
}

watch(statsType, () => {
  nextTick(() => { updateStatsChart() })
})

watch(companyData, () => {
  nextTick(() => { if (pieChart) initPieChart() })
}, { deep: true })

onMounted(async () => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  await nextTick()
  const initAllCharts = () => {
    initMapChart()
    initPieChart()
    initLineChart()
    initStatsChart()
  }
  initAllCharts()
  setTimeout(initAllCharts, 100)
  await fetchEmployeeList()
  await fetchDailyStats()
  await fetchWeeklyStats()
  await fetchMonthlyStats()
  nextTick(() => { updateStatsChart() })
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  if (resizeTimer) clearTimeout(resizeTimer)
  mapChart && mapChart.dispose()
  pieChart && pieChart.dispose()
  lineChart && lineChart.dispose()
  statsChart && statsChart.dispose()
  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
$primary-color: #00f5ff;
$primary-dark: #00a5ff;
$bg-dark: #0a1628;
$bg-darker: #081020;

.dashboard-container {
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, $bg-darker 0%, $bg-dark 20%, #0c1930 50%, $bg-dark 80%, $bg-darker 100%);
}

.bg-layer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;

  .bg-glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.2;
    pointer-events: none;
  }

  .top-glow {
    top: -150px;
    left: 50%;
    transform: translateX(-50%);
    width: 1000px;
    height: 350px;
    background: radial-gradient(ellipse, rgba(0, 245, 255, 0.5), transparent 70%);
    animation: glowPulse 4s ease-in-out infinite;
  }

  .bottom-glow {
    bottom: -100px;
    left: 50%;
    transform: translateX(-50%);
    width: 1200px;
    height: 300px;
    background: radial-gradient(ellipse, rgba(0, 165, 255, 0.35), transparent 70%);
    animation: glowPulse 5s ease-in-out infinite 1s;
  }

  .left-glow {
    left: -150px;
    top: 50%;
    transform: translateY(-50%);
    width: 400px;
    height: 500px;
    background: radial-gradient(ellipse, rgba(0, 245, 255, 0.15), transparent 70%);
  }

  .right-glow {
    right: -150px;
    top: 50%;
    transform: translateY(-50%);
    width: 400px;
    height: 500px;
    background: radial-gradient(ellipse, rgba(0, 165, 255, 0.12), transparent 70%);
  }

  .bg-grid {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      linear-gradient(rgba(0, 245, 255, 0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 245, 255, 0.025) 1px, transparent 1px);
    background-size: 50px 50px;
  }
}

.corner-deco {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 10;

  .deco-tl, .deco-tr, .deco-bl, .deco-br {
    position: absolute;
    width: 35px;
    height: 35px;

    .line-h, .line-v {
      position: absolute;
      background: linear-gradient(90deg, rgba(0, 245, 255, 0.85), transparent);
    }

    .line-h { height: 2.5px; width: 100%; }
    .line-v { width: 2.5px; height: 100%; background: linear-gradient(180deg, rgba(0, 245, 255, 0.85), transparent); }
  }

  .deco-tl { top: 18px; left: 18px; .line-h { top:0; left:0; } .line-v { top:0; left:0; } }
  .deco-tr { top: 18px; right: 18px; .line-h { top:0; right:0; background: linear-gradient(-90deg, rgba(0,245,255,0.85), transparent); } .line-v { top:0; right:0; } }
  .deco-bl { bottom: 18px; left: 18px; .line-h { bottom:0; left:0; } .line-v { bottom:0; left:0; background: linear-gradient(0deg, rgba(0,245,255,0.85), transparent); } }
  .deco-br { bottom: 18px; right: 18px; .line-h { bottom:0; right:0; background: linear-gradient(-90deg, rgba(0,245,255,0.85), transparent); } .line-v { bottom:0; right:0; background: linear-gradient(0deg, rgba(0,245,255,0.85), transparent); } }
}

.dashboard-header {
  height: 95px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0 80px;
  z-index: 5;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50px;
    right: 50px;
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, rgba(0, 245, 255, 0.15) 15%, rgba(0, 245, 255, 0.5) 30%, rgba(0, 245, 255, 0.7) 50%, rgba(0, 245, 255, 0.5) 70%, rgba(0, 245, 255, 0.15) 85%, transparent 100%);
  }

  .header-content {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    position: relative;
  }

  .header-icon {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 25px;
    color: $primary-color;

    .icon-ring {
      position: absolute;
      width: 55px;
      height: 55px;
      border: 2px solid rgba(0, 245, 255, 0.35);
      border-radius: 50%;
      animation: ringPulse 3s infinite ease-in-out;

      &::before {
        content: '';
        position: absolute;
        top: -10px;
        left: -10px;
        right: -10px;
        bottom: -10px;
        border: 1px solid rgba(0, 245, 255, 0.18);
        border-radius: 50%;
      }
    }
  }

  .header-text {
    display: flex;
    flex-direction: column;
    align-items: center;

    .main-title {
      font-size: 38px;
      font-weight: 800;
      margin: 0;
      background: linear-gradient(90deg, $primary-color 0%, $primary-dark 25%, $primary-color 50%, $primary-dark 75%, $primary-color 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: gradientFlow 5s linear infinite;
      letter-spacing: 10px;
      text-shadow: 0 0 50px rgba(0, 245, 255, 0.25);
    }

    .subtitle {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.45);
      letter-spacing: 8px;
      margin-top: 8px;
      text-transform: uppercase;
    }
  }

  .header-time {
    position: absolute;
    right: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    padding: 10px 18px;
    background: rgba(0, 50, 100, 0.2);
    border: 1px solid rgba(0, 245, 255, 0.2);
    border-radius: 6px;

    .time-label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.5);
      letter-spacing: 3px;
      margin-bottom: 4px;
    }

    .time-value {
      font-size: 20px;
      font-weight: 700;
      color: $primary-color;
      font-family: 'Courier New', monospace;
      text-shadow: 0 0 20px rgba(0, 245, 255, 0.5);
      letter-spacing: 2px;
    }
  }
}

.dashboard-main {
  display: flex;
  padding: 18px 45px 25px;
  gap: 18px;
  height: calc(100vh - 95px);
  box-sizing: border-box;
  position: relative;
  z-index: 5;
}

.panel-group {
  width: 18%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.center-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  width: 64%;
}

.data-panel {
  flex: 1;
  position: relative;
  background: linear-gradient(135deg, rgba(0, 80, 120, 0.1) 0%, rgba(0, 40, 80, 0.05) 50%, rgba(0, 80, 120, 0.1) 100%);
  border: 1.5px solid rgba(0, 245, 255, 0.15);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    border: 2.5px solid $primary-color;
    opacity: 0.7;
    pointer-events: none;
    z-index: 5;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
    border-radius: 6px 0 0 0;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
    border-radius: 0 0 6px 0;
  }

  &:hover {
    border-color: rgba(0, 245, 255, 0.35);
    box-shadow: 0 0 30px rgba(0, 245, 255, 0.08);
  }
}

.panel-title-bar {
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  position: relative;
  background: linear-gradient(90deg, rgba(0, 245, 255, 0.12) 0%, transparent 75%);

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 18px;
    right: 18px;
    height: 1.5px;
    background: linear-gradient(90deg, rgba(0, 245, 255, 0.35) 0%, rgba(0, 245, 255, 0.05) 100%);
  }

  .title-icon {
    color: $primary-color;
    margin-right: 12px;
    filter: drop-shadow(0 0 10px rgba(0, 245, 255, 0.5));
    font-size: 20px;
  }

  .title-text {
    font-size: 15px;
    font-weight: 700;
    color: $primary-color;
    letter-spacing: 3px;
  }
}

.panel-content {
  flex: 1;
  padding: 16px;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.chart-content {
  padding: 12px 18px;
}

.chart-wrapper {
  width: 100%;
  height: 100%;
}

.overview-panel {
  flex: 0 0 auto;
  min-height: 180px;

  .metric-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .metric-card {
    display: flex;
    align-items: center;
    padding: 14px 12px;
    background: linear-gradient(135deg, rgba(0, 80, 120, 0.18) 0%, rgba(0, 40, 80, 0.1) 100%);
    border-radius: 8px;
    border: 1.5px solid rgba(0, 245, 255, 0.1);
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
    }

    &.primary::before { background: linear-gradient(90deg, $primary-color, transparent); }
    &.success::before { background: linear-gradient(90deg, #00d4aa, transparent); }
    &.warning::before { background: linear-gradient(90deg, #ffd500, transparent); }
    &.info::before { background: linear-gradient(90deg, #9d65ff, transparent); }

    &:hover {
      border-color: rgba(0, 245, 255, 0.3);
      background: linear-gradient(135deg, rgba(0, 100, 150, 0.25) 0%, rgba(0, 60, 120, 0.15) 100%);
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(0, 245, 255, 0.1);
    }

    .metric-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      position: relative;

      :deep(.el-icon) {
        font-size: 24px;
        color: #fff;
        z-index: 1;
      }

      .primary & { 
        background: linear-gradient(135deg, $primary-color, $primary-dark); 
        box-shadow: 0 0 25px rgba(0, 245, 255, 0.4); 
      }
      .success & { 
        background: linear-gradient(135deg, #00d4aa, #00a580); 
        box-shadow: 0 0 25px rgba(0, 212, 170, 0.4); 
      }
      .warning & { 
        background: linear-gradient(135deg, #ffd500, #ff8a00); 
        box-shadow: 0 0 25px rgba(255, 213, 0, 0.4); 
      }
      .info & { 
        background: linear-gradient(135deg, #9d65ff, #6366f1); 
        box-shadow: 0 0 25px rgba(157, 101, 255, 0.4); 
      }
    }

    .metric-info {
      flex: 1;
      min-width: 0;

      .metric-value {
        font-size: 20px;
        font-weight: 800;
        color: #fff;
        text-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
      }

      .metric-label {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.5);
        margin-top: 3px;
        letter-spacing: 1px;
      }
    }
  }
}

.map-container {
  flex: 1;
  position: relative;
  background: linear-gradient(135deg, rgba(0, 60, 100, 0.08) 0%, rgba(0, 30, 60, 0.05) 50%, rgba(0, 60, 100, 0.08) 100%);
  border: 2px solid rgba(0, 245, 255, 0.18);
  border-radius: 12px;
  overflow: hidden;
  min-height: 0;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 24px;
    border: 3px solid $primary-color;
    opacity: 0.6;
    pointer-events: none;
    z-index: 10;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
    border-radius: 8px 0 0 0;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
    border-radius: 0 0 8px 0;
  }
}

.map-wrapper {
  width: 100%;
  height: 100%;
}

.map-title-overlay {
  position: absolute;
  top: 20px;
  left: 25px;
  right: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
  z-index: 15;
}

.map-title-text {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: 800;
  color: $primary-color;
  letter-spacing: 4px;
  padding: 12px 22px;
  background: linear-gradient(90deg, rgba(8, 16, 32, 0.95) 0%, rgba(8, 16, 32, 0.7) 50%, rgba(8, 16, 32, 0.5) 100%);
  border: 1.5px solid rgba(0, 245, 255, 0.3);
  border-radius: 6px;
  position: relative;
  text-shadow: 0 0 20px rgba(0, 245, 255, 0.5);

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, $primary-color, $primary-dark);
    border-radius: 0 2px 2px 0;
  }

  .title-icon-circle {
    width: 10px;
    height: 10px;
    background: $primary-color;
    border-radius: 50%;
    margin-right: 14px;
    box-shadow: 0 0 15px rgba(0, 245, 255, 0.9);
    animation: pulse 1.5s infinite;
  }
}

.map-stats {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 18px;
  background: rgba(8, 16, 32, 0.85);
  border: 1px solid rgba(0, 245, 255, 0.2);
  border-radius: 6px;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .stat-value {
      font-size: 22px;
      font-weight: 800;
      color: $primary-color;
      text-shadow: 0 0 15px rgba(0, 245, 255, 0.5);
    }

    .stat-label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.5);
      margin-top: 2px;
    }
  }

  .stat-divider {
    width: 1px;
    height: 35px;
    background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.4), transparent);
  }
}

.map-legend-overlay {
  position: absolute;
  bottom: 20px;
  left: 25px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(8, 16, 32, 0.85);
  border: 1px solid rgba(0, 245, 255, 0.2);
  border-radius: 6px;
  z-index: 15;

  .legend-title {
    font-size: 12px;
    font-weight: 600;
    color: $primary-color;
    letter-spacing: 2px;
  }

  .legend-gradient-bar {
    width: 120px;
    height: 14px;
    background: rgba(0, 40, 80, 0.5);
    border-radius: 3px;
    overflow: hidden;
    border: 1px solid rgba(0, 245, 255, 0.2);

    .gradient-fill {
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, rgba(0, 40, 80, 0.8) 0%, rgba(0, 100, 180, 0.85) 33%, rgba(0, 150, 220, 0.9) 66%, rgba(0, 245, 255, 1) 100%);
    }
  }

  .legend-labels {
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.stats-container {
  height: 160px;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, rgba(0, 80, 120, 0.1) 0%, rgba(0, 40, 80, 0.05) 100%);
  border: 1.5px solid rgba(0, 245, 255, 0.15);
  border-radius: 8px;
  padding: 12px 20px;
  box-sizing: border-box;
  position: relative;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 12px;
    height: 12px;
    border: 2px solid $primary-color;
    opacity: 0.6;
    pointer-events: none;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
    border-radius: 4px 0 0 0;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
    border-radius: 0 0 4px 0;
  }

  .stats-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .stats-left {
      display: flex;
      align-items: center;
      gap: 10px;

      .stats-icon {
        color: $primary-color;
        filter: drop-shadow(0 0 8px rgba(0, 245, 255, 0.5));
      }

      .stats-label {
        font-size: 14px;
        font-weight: 700;
        color: $primary-color;
        letter-spacing: 2px;
      }
    }
  }

  .stats-tabs {
    display: flex;
    gap: 8px;

    .tab-item {
      padding: 6px 16px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
      background: rgba(0, 80, 120, 0.12);
      border: 1px solid rgba(0, 245, 255, 0.12);
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 6px;

      .tab-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transition: all 0.3s ease;
      }

      &:hover {
        color: rgba(255, 255, 255, 0.8);
        border-color: rgba(0, 245, 255, 0.25);
        background: rgba(0, 100, 150, 0.15);

        .tab-dot {
          background: $primary-color;
          box-shadow: 0 0 8px rgba(0, 245, 255, 0.8);
        }
      }

      &.active {
        color: $primary-color;
        background: rgba(0, 245, 255, 0.18);
        border-color: rgba(0, 245, 255, 0.45);
        box-shadow: 0 0 15px rgba(0, 245, 255, 0.15);

        .tab-dot {
          background: $primary-color;
          box-shadow: 0 0 10px rgba(0, 245, 255, 0.9);
        }
      }
    }
  }

  .stats-chart {
    flex: 1;
    width: 100%;
    min-height: 0;
  }
}

.table-panel {
  flex: 0 0 auto;
  min-height: 220px;
  max-height: 300px;
}

.table-content {
  padding: 8px 14px;
  display: flex;
  flex-direction: column;

  :deep(.el-table) {
    background: transparent;
    border: none;
    flex: 1;
    min-height: 0;

    &::before { display: none; }

    th.el-table__cell {
      background: rgba(0, 80, 120, 0.18) !important;
      color: $primary-color;
      font-weight: 700;
      font-size: 11px;
      border-bottom: 1.5px solid rgba(0, 245, 255, 0.25);
    }

    td.el-table__cell {
      border-bottom: 1px solid rgba(0, 245, 255, 0.08);
      padding: 8px 0;
    }

    .el-table__row:hover > td {
      background: rgba(0, 100, 150, 0.15) !important;
    }

    .el-table__row--striped td {
      background: rgba(0, 50, 100, 0.05) !important;
    }
  }

  .index-num {
    color: rgba(255, 255, 255, 0.4);
    font-size: 10px;
  }

  .date-text {
    color: rgba(255, 255, 255, 0.75);
    font-size: 11px;
  }

  .quantity-num {
    color: $primary-color;
    font-weight: 700;
    font-size: 12px;
    text-shadow: 0 0 8px rgba(0, 245, 255, 0.4);
  }

  :deep(.company-tag) {
    background: rgba(0, 245, 255, 0.12);
    border-color: rgba(0, 245, 255, 0.35);
    color: $primary-color;
    font-size: 10px;
    font-weight: 600;
  }

  .custom-pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 10px;
    border-top: 1.5px solid rgba(0, 245, 255, 0.12);
    margin-top: 8px;

    .page-info {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.45);

      .page-highlight {
        color: $primary-color;
        font-weight: 700;
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.4);
      }
    }

    .page-buttons {
      display: flex;
      align-items: center;
      gap: 10px;

      .page-number-box {
        display: flex;
        align-items: center;
        gap: 4px;

        .page-current {
          font-size: 14px;
          font-weight: 700;
          color: $primary-color;
          text-shadow: 0 0 8px rgba(0, 245, 255, 0.5);
        }

        .page-sep {
          color: rgba(255, 255, 255, 0.3);
        }

        .page-total {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
        }
      }

      :deep(.el-button) {
        padding: 5px 10px;
        background: rgba(0, 80, 120, 0.15);
        border-color: rgba(0, 245, 255, 0.2);
        color: rgba(255, 255, 255, 0.7);
        border-radius: 4px;
        transition: all 0.3s ease;

        &:hover:not(:disabled) {
          background: rgba(0, 100, 150, 0.25);
          border-color: rgba(0, 245, 255, 0.4);
          color: $primary-color;
        }

        &:disabled {
          background: rgba(0, 40, 80, 0.1);
          border-color: rgba(0, 245, 255, 0.05);
          color: rgba(255, 255, 255, 0.2);
        }
      }
    }
  }
}

@keyframes ringPulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.08); opacity: 1; }
}

@keyframes gradientFlow {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.9); }
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.2; transform: translateX(-50%) scale(1); }
  50% { opacity: 0.3; transform: translateX(-50%) scale(1.1); }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
</style>
