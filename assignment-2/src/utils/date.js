// src/utils/date.js

// 날짜를 'YYYY-MM-DD' 문자열로 변환
export function formatDate(year, month, day) {
  const mm = String(month + 1).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  return `${year}-${mm}-${dd}`
}
