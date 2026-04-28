import request from '@/utils/request'

export function getEmployeeList() {
  return request({
    url: '/employee/list',
    method: 'get'
  })
}

export function getEmployeePage(page = 1, size = 10) {
  return request({
    url: '/employee/page',
    method: 'get',
    params: { page, size }
  })
}

export function getEmployeeById(id) {
  return request({
    url: `/employee/${id}`,
    method: 'get'
  })
}

export function addEmployee(data) {
  return request({
    url: '/employee',
    method: 'post',
    data
  })
}

export function updateEmployee(data) {
  return request({
    url: '/employee',
    method: 'put',
    data
  })
}

export function deleteEmployee(id) {
  return request({
    url: `/employee/${id}`,
    method: 'delete'
  })
}

export function getDailyStats() {
  return request({
    url: '/employee/stats/daily',
    method: 'get'
  })
}

export function getWeeklyStats() {
  return request({
    url: '/employee/stats/weekly',
    method: 'get'
  })
}

export function getMonthlyStats() {
  return request({
    url: '/employee/stats/monthly',
    method: 'get'
  })
}
