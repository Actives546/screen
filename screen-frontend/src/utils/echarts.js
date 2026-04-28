import * as echarts from 'echarts'

export function useECharts() {
  const initChart = (el) => {
    if (!el) return null
    return echarts.init(el)
  }

  const setOption = (chart, option) => {
    if (!chart) return
    chart.setOption(option, true)
  }

  const resize = (chart) => {
    if (!chart) return
    chart.resize()
  }

  const dispose = (chart) => {
    if (!chart) return
    chart.dispose()
  }

  return {
    initChart,
    setOption,
    resize,
    dispose,
    echarts
  }
}
