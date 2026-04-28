import request from '@/utils/request'

export function getMapData() {
  return request({
    url: '/map/china',
    method: 'get'
  })
}

export const provinceData = [
  { name: '北京市', value: 1200, center: [116.46, 40.0] },
  { name: '天津市', value: 580, center: [117.2, 39.13] },
  { name: '河北省', value: 1350, center: [114.48, 38.03] },
  { name: '山西省', value: 780, center: [112.53, 37.87] },
  { name: '内蒙古自治区', value: 620, center: [111.65, 40.82] },
  { name: '辽宁省', value: 920, center: [123.43, 41.8] },
  { name: '吉林省', value: 560, center: [125.32, 43.9] },
  { name: '黑龙江省', value: 680, center: [126.63, 45.75] },
  { name: '上海市', value: 1500, center: [121.48, 31.22] },
  { name: '江苏省', value: 1800, center: [118.78, 32.04] },
  { name: '浙江省', value: 1400, center: [120.19, 30.26] },
  { name: '安徽省', value: 890, center: [117.27, 31.86] },
  { name: '福建省', value: 720, center: [119.3, 26.08] },
  { name: '江西省', value: 650, center: [115.89, 28.68] },
  { name: '山东省', value: 1100, center: [117.0, 36.67] },
  { name: '河南省', value: 920, center: [113.65, 34.76] },
  { name: '湖北省', value: 880, center: [114.31, 30.52] },
  { name: '湖南省', value: 760, center: [112.94, 28.23] },
  { name: '广东省', value: 2300, center: [113.23, 23.16] },
  { name: '广西壮族自治区', value: 590, center: [108.33, 22.84] },
  { name: '海南省', value: 280, center: [110.35, 20.02] },
  { name: '重庆市', value: 680, center: [106.54, 29.59] },
  { name: '四川省', value: 950, center: [104.06, 30.67] },
  { name: '贵州省', value: 450, center: [106.71, 26.57] },
  { name: '云南省', value: 520, center: [102.73, 25.04] },
  { name: '西藏自治区', value: 120, center: [91.11, 29.97] },
  { name: '陕西省', value: 720, center: [108.95, 34.27] },
  { name: '甘肃省', value: 380, center: [103.73, 36.03] },
  { name: '青海省', value: 150, center: [101.74, 36.56] },
  { name: '宁夏回族自治区', value: 210, center: [106.27, 38.47] },
  { name: '新疆维吾尔自治区', value: 320, center: [87.68, 43.77] },
  { name: '台湾省', value: 450, center: [121.5, 25.05] },
  { name: '香港特别行政区', value: 620, center: [114.17, 22.28] },
  { name: '澳门特别行政区', value: 180, center: [113.54, 22.19] }
]

export const cityPoints = [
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

export const simplifiedChinaGeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: '黑龙江省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[123.0, 43.5], [134.0, 48.5], [134.0, 53.5], [123.0, 53.5], [123.0, 43.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '吉林省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[123.0, 40.5], [131.0, 40.5], [131.0, 46.0], [123.0, 46.0], [123.0, 40.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '辽宁省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[119.0, 38.5], [125.5, 38.5], [125.5, 42.5], [119.0, 42.5], [119.0, 38.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '内蒙古自治区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[97.0, 37.0], [126.0, 37.0], [126.0, 50.5], [97.0, 50.5], [97.0, 37.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '新疆维吾尔自治区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[73.5, 34.5], [96.5, 34.5], [96.5, 49.5], [73.5, 49.5], [73.5, 34.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '西藏自治区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[78.5, 27.0], [99.0, 27.0], [99.0, 36.5], [78.5, 36.5], [78.5, 27.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '青海省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[89.5, 31.5], [103.0, 31.5], [103.0, 39.5], [89.5, 39.5], [89.5, 31.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '甘肃省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[92.5, 32.5], [108.5, 32.5], [108.5, 43.0], [92.5, 43.0], [92.5, 32.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '宁夏回族自治区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[104.2, 35.2], [107.7, 35.2], [107.7, 39.5], [104.2, 39.5], [104.2, 35.2]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '陕西省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[105.5, 31.5], [111.0, 31.5], [111.0, 39.5], [105.5, 39.5], [105.5, 31.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '山西省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[110.5, 34.5], [114.5, 34.5], [114.5, 40.5], [110.5, 40.5], [110.5, 34.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '河北省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.5, 36.0], [119.8, 36.0], [119.8, 42.5], [113.5, 42.5], [113.5, 36.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '北京市' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[115.4, 39.4], [117.5, 39.4], [117.5, 41.1], [115.4, 41.1], [115.4, 39.4]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '天津市' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[116.7, 38.5], [118.0, 38.5], [118.0, 40.2], [116.7, 40.2], [116.7, 38.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '山东省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[114.8, 34.3], [122.7, 34.3], [122.7, 38.5], [114.8, 38.5], [114.8, 34.3]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '河南省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[110.3, 31.3], [116.7, 31.3], [116.7, 36.4], [110.3, 36.4], [110.3, 31.3]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '江苏省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[116.3, 30.7], [121.9, 30.7], [121.9, 35.2], [116.3, 35.2], [116.3, 30.7]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '安徽省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[114.8, 29.3], [119.7, 29.3], [119.7, 34.7], [114.8, 34.7], [114.8, 29.3]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '浙江省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[118.0, 27.0], [123.2, 27.0], [123.2, 31.5], [118.0, 31.5], [118.0, 27.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '上海市' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[121.0, 30.7], [122.2, 30.7], [122.2, 31.9], [121.0, 31.9], [121.0, 30.7]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '湖北省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[108.5, 29.0], [116.1, 29.0], [116.1, 33.5], [108.5, 33.5], [108.5, 29.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '湖南省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[108.7, 24.5], [114.2, 24.5], [114.2, 30.1], [108.7, 30.1], [108.7, 24.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '江西省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.3, 24.5], [118.3, 24.5], [118.3, 30.1], [113.3, 30.1], [113.3, 24.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '福建省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[116.3, 23.5], [120.5, 23.5], [120.5, 28.5], [116.3, 28.5], [116.3, 23.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '台湾省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[120.0, 21.9], [122.1, 21.9], [122.1, 25.3], [120.0, 25.3], [120.0, 21.9]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '广东省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[109.6, 20.2], [117.3, 20.2], [117.3, 25.5], [109.6, 25.5], [109.6, 20.2]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '广西壮族自治区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[104.3, 20.8], [112.1, 20.8], [112.1, 26.4], [104.3, 26.4], [104.3, 20.8]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '海南省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[108.5, 18.2], [111.1, 18.2], [111.1, 20.2], [108.5, 20.2], [108.5, 18.2]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '香港特别行政区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.8, 22.1], [114.4, 22.1], [114.4, 22.6], [113.8, 22.6], [113.8, 22.1]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '澳门特别行政区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[113.5, 22.0], [113.6, 22.0], [113.6, 22.2], [113.5, 22.2], [113.5, 22.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '重庆市' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[105.2, 28.1], [110.2, 28.1], [110.2, 32.2], [105.2, 32.2], [105.2, 28.1]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '四川省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[97.3, 26.0], [108.1, 26.0], [108.1, 34.4], [97.3, 34.4], [97.3, 26.0]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '贵州省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[103.5, 24.5], [109.6, 24.5], [109.6, 29.3], [103.5, 29.3], [103.5, 24.5]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: '云南省' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[97.5, 21.1], [106.2, 21.1], [106.2, 29.3], [97.5, 29.3], [97.5, 21.1]]]
      }
    }
  ]
}
