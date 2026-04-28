<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <div class="header-left"></div>
      <div class="header-title">
        <h1>职工数据化大屏</h1>
        <div class="current-time">{{ currentTime }}</div>
      </div>
      <div class="header-right"></div>
    </header>

    <main class="dashboard-main">
      <div class="panel left-panel">
        <div class="panel-item">
          <div class="panel-header">
            <span class="panel-title">区域一</span>
          </div>
          <div class="panel-content">
            <div class="placeholder-content">
              <el-icon size="48"><DataAnalysis /></el-icon>
              <p>数据展示区域</p>
            </div>
          </div>
        </div>
        <div class="panel-item">
          <div class="panel-header">
            <span class="panel-title">区域二</span>
          </div>
          <div class="panel-content">
            <div class="placeholder-content">
              <el-icon size="48"><TrendCharts /></el-icon>
              <p>趋势图表区域</p>
            </div>
          </div>
        </div>
      </div>

      <div class="center-panel">
        <div class="center-header">
          <div class="center-title">核心数据看板</div>
          <el-button type="primary" @click="handleTestConnection" :loading="loading">
            测试连接后端
          </el-button>
        </div>
        
        <div class="center-content" v-if="responseData">
          <el-card class="response-card" shadow="never">
            <template #header>
              <div class="card-header">
                <span>后端响应数据</span>
                <el-tag type="success">连接成功</el-tag>
              </div>
            </template>
            <div class="response-content">
              <div class="response-item">
                <span class="label">状态：</span>
                <span class="value">{{ responseData.status }}</span>
              </div>
              <div class="response-item">
                <span class="label">消息：</span>
                <span class="value">{{ responseData.message }}</span>
              </div>
              <div class="response-item">
                <span class="label">时间：</span>
                <span class="value">{{ responseData.timestamp }}</span>
              </div>
            </div>
          </el-card>
        </div>

        <div class="center-placeholder" v-else>
          <el-icon size="80" class="placeholder-icon"><Monitor /></el-icon>
          <p class="placeholder-text">点击上方按钮测试与后端的连接</p>
        </div>
      </div>

      <div class="panel right-panel">
        <div class="panel-item">
          <div class="panel-header">
            <span class="panel-title">区域三</span>
          </div>
          <div class="panel-content">
            <div class="placeholder-content">
              <el-icon size="48"><PieChart /></el-icon>
              <p>占比图表区域</p>
            </div>
          </div>
        </div>
        <div class="panel-item">
          <div class="panel-header">
            <span class="panel-title">区域四</span>
          </div>
          <div class="panel-content">
            <div class="placeholder-content">
              <el-icon size="48"><Table /></el-icon>
              <p>数据列表区域</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { testApi } from '@/api/test'

const currentTime = ref('')
const loading = ref(false)
const responseData = ref(null)

let timer = null

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const weekDay = weekDays[now.getDay()]
  currentTime.value = `${year}年${month}月${day}日 ${weekDay} ${hour}:${minute}:${second}`
}

const handleTestConnection = async () => {
  loading.value = true
  responseData.value = null
  try {
    const res = await testApi()
    responseData.value = res.data
    ElMessage.success('后端连接成功！')
  } catch (error) {
    ElMessage.error('后端连接失败，请检查后端服务是否启动')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<style lang="scss" scoped>
.dashboard-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #0b1a3f 0%, #081229 100%);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 20% 30%, rgba(0, 180, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 70%, rgba(0, 180, 255, 0.08) 0%, transparent 40%);
    pointer-events: none;
  }
}

.dashboard-header {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  position: relative;
  background: linear-gradient(180deg, rgba(0, 180, 255, 0.1) 0%, transparent 100%);
  border-bottom: 1px solid rgba(0, 180, 255, 0.2);

  .header-left,
  .header-right {
    width: 300px;
    height: 60px;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      border: 1px solid rgba(0, 180, 255, 0.3);
    }
  }

  .header-left {
    &::before {
      border-right: none;
      clip-path: polygon(0 0, 85% 0, 100% 100%, 0 100%);
    }
  }

  .header-right {
    &::before {
      border-left: none;
      clip-path: polygon(0 100%, 15% 0, 100% 0, 100% 100%);
    }
  }

  .header-title {
    text-align: center;
    position: relative;

    h1 {
      font-size: 32px;
      font-weight: 600;
      background: linear-gradient(90deg, #00d4ff, #0099ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-shadow: 0 0 20px rgba(0, 180, 255, 0.5);
      letter-spacing: 8px;
      margin: 0;
    }

    .current-time {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.7);
      margin-top: 5px;
      letter-spacing: 2px;
    }
  }
}

.dashboard-main {
  flex: 1;
  display: flex;
  padding: 20px;
  gap: 20px;
  position: relative;
}

.panel {
  width: 25%;
  display: flex;
  flex-direction: column;
  gap: 20px;

  .panel-item {
    flex: 1;
    background: linear-gradient(135deg, rgba(0, 180, 255, 0.05) 0%, rgba(0, 100, 180, 0.02) 100%);
    border: 1px solid rgba(0, 180, 255, 0.2);
    position: relative;
    display: flex;
    flex-direction: column;

    &::before,
    &::after {
      content: '';
      position: absolute;
      width: 15px;
      height: 15px;
      border: 2px solid #00d4ff;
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
      height: 50px;
      display: flex;
      align-items: center;
      padding: 0 20px;
      background: linear-gradient(90deg, rgba(0, 180, 255, 0.1) 0%, transparent 100%);
      border-bottom: 1px solid rgba(0, 180, 255, 0.15);

      .panel-title {
        font-size: 16px;
        font-weight: 500;
        color: #00d4ff;
        letter-spacing: 2px;
        position: relative;
        padding-left: 12px;

        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 16px;
          background: linear-gradient(180deg, #00d4ff, #0066ff);
          border-radius: 2px;
        }
      }
    }

    .panel-content {
      flex: 1;
      padding: 15px;
    }

    .placeholder-content {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.4);

      p {
        margin-top: 15px;
        font-size: 14px;
        letter-spacing: 2px;
      }
    }
  }
}

.center-panel {
  flex: 1;
  background: linear-gradient(135deg, rgba(0, 180, 255, 0.05) 0%, rgba(0, 100, 180, 0.02) 100%);
  border: 1px solid rgba(0, 180, 255, 0.2);
  position: relative;
  display: flex;
  flex-direction: column;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid #00d4ff;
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

  .center-header {
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 30px;
    background: linear-gradient(90deg, rgba(0, 180, 255, 0.1) 0%, transparent 50%, rgba(0, 180, 255, 0.1) 100%);
    border-bottom: 1px solid rgba(0, 180, 255, 0.15);

    .center-title {
      font-size: 20px;
      font-weight: 600;
      color: #00d4ff;
      letter-spacing: 4px;
      text-shadow: 0 0 10px rgba(0, 180, 255, 0.3);
    }
  }

  .center-content {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;

    .response-card {
      width: 100%;
      max-width: 500px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(0, 180, 255, 0.3);

      :deep(.el-card__header) {
        background: rgba(0, 180, 255, 0.1);
        border-bottom: 1px solid rgba(0, 180, 255, 0.2);
        padding: 15px 20px;
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
        color: #00d4ff;
        font-size: 16px;
      }

      :deep(.el-card__body) {
        padding: 30px 20px;
      }

      .response-content {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .response-item {
        display: flex;
        align-items: center;
        padding: 15px 20px;
        background: rgba(0, 180, 255, 0.05);
        border: 1px solid rgba(0, 180, 255, 0.1);
        border-radius: 4px;

        .label {
          width: 80px;
          color: rgba(255, 255, 255, 0.6);
          font-weight: 500;
        }

        .value {
          flex: 1;
          color: #00d4ff;
          font-weight: 600;
          font-size: 15px;
        }
      }
    }
  }

  .center-placeholder {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.4);

    .placeholder-icon {
      margin-bottom: 20px;
    }

    .placeholder-text {
      font-size: 16px;
      letter-spacing: 2px;
    }
  }
}
</style>
