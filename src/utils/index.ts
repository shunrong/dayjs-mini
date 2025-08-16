// 工具函数集合

import { UnitType } from '../types';

/**
 * 判断是否为闰年
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * 获取月份的天数
 */
export function getDaysInMonth(year: number, month: number): number {
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  
  if (month === 1 && isLeapYear(year)) {
    return 29;
  }
  
  return daysInMonth[month] || 31;
}

/**
 * 补齐数字前导零
 */
export function padZero(num: number, length: number = 2): string {
  return num.toString().padStart(length, '0');
}

/**
 * 解析日期字符串
 */
export function parseDate(input: any): Date | null {
  if (input instanceof Date) {
    return isNaN(input.getTime()) ? null : input;
  }
  
  if (typeof input === 'number') {
    const date = new Date(input);
    return isNaN(date.getTime()) ? null : date;
  }
  
  if (typeof input === 'string') {
    // 对于 YYYY-MM-DD 格式，确保解析为本地时间
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(input);
    if (dateOnly) {
      const parts = input.split('-').map(Number);
      if (parts.length === 3 && parts.every(part => !isNaN(part))) {
        const year = parts[0]!;
        const month = parts[1]!;
        const day = parts[2]!;
        const date = new Date(year, month - 1, day);
        return isNaN(date.getTime()) ? null : date;
      }
    }
    
    // 其他格式的日期字符串解析
    const date = new Date(input);
    return isNaN(date.getTime()) ? null : date;
  }
  
  if (input === null || input === undefined) {
    return null;
  }
  
  return null;
}

/**
 * 克隆Date对象
 */
export function cloneDate(date: Date): Date {
  return new Date(date.getTime());
}

/**
 * 单位转换为毫秒
 */
export function unitToMs(unit: UnitType): number {
  const units: Record<UnitType, number> = {
    millisecond: 1,
    second: 1000,
    minute: 60 * 1000,
    hour: 60 * 60 * 1000,
    day: 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000, // 近似值
    year: 365 * 24 * 60 * 60 * 1000  // 近似值
  };
  
  return units[unit] || 0;
}

/**
 * 获取单位的开始时间
 */
export function startOf(date: Date, unit: UnitType): Date {
  const cloned = cloneDate(date);
  
  switch (unit) {
    case 'year':
      cloned.setMonth(0);
      cloned.setDate(1);
      cloned.setHours(0, 0, 0, 0);
      break;
    case 'month':
      cloned.setDate(1);
      cloned.setHours(0, 0, 0, 0);
      break;
    case 'day':
      cloned.setHours(0, 0, 0, 0);
      break;
    case 'hour':
      cloned.setMinutes(0, 0, 0);
      break;
    case 'minute':
      cloned.setSeconds(0, 0);
      break;
    case 'second':
      cloned.setMilliseconds(0);
      break;
  }
  
  return cloned;
}

/**
 * 获取单位的结束时间
 */
export function endOf(date: Date, unit: UnitType): Date {
  const cloned = cloneDate(date);
  
  switch (unit) {
    case 'year':
      cloned.setMonth(11, 31);
      cloned.setHours(23, 59, 59, 999);
      break;
    case 'month':
      cloned.setMonth(cloned.getMonth() + 1, 0);
      cloned.setHours(23, 59, 59, 999);
      break;
    case 'day':
      cloned.setHours(23, 59, 59, 999);
      break;
    case 'hour':
      cloned.setMinutes(59, 59, 999);
      break;
    case 'minute':
      cloned.setSeconds(59, 999);
      break;
    case 'second':
      cloned.setMilliseconds(999);
      break;
  }
  
  return cloned;
}

/**
 * 格式化日期
 */
export function formatDate(date: Date, template: string = 'YYYY-MM-DD HH:mm:ss'): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const milliseconds = date.getMilliseconds();
  
  return template
    .replace(/YYYY/g, year.toString())
    .replace(/MM/g, padZero(month))
    .replace(/DD/g, padZero(day))
    .replace(/HH/g, padZero(hours))
    .replace(/mm/g, padZero(minutes))
    .replace(/ss/g, padZero(seconds))
    .replace(/SSS/g, padZero(milliseconds, 3));
}
