// src/utils/date.js

// 기존: YYYY-MM-DD 문자열 생성 (month는 0-based)
export function formatDate(year, month, day) {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

// ⭐ 추가 1: 해당 월의 마지막 날짜(=일수) 구하기
export function getDaysInMonth(year, month) {
  // 다음 달 0일 = 이번 달 마지막 날
  return new Date(year, month + 1, 0).getDate();
}

// ⭐ 추가 2: 해당 월 1일이 무슨 요일인지 (0=일요일 ~ 6=토요일)
export function getFirstDayOfWeek(year, month) {
  return new Date(year, month, 1).getDay();
}
