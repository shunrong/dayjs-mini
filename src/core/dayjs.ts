// 核心 Dayjs 类实现 - 修复版本

import { DayjsInstance, UnitType, DateInput } from '../types';
import {
  parseDate,
  cloneDate,
  isLeapYear as utilIsLeapYear,
  getDaysInMonth,
  startOf as utilStartOf,
  endOf as utilEndOf,
  formatDate,
  unitToMs
} from '../utils';

export class Dayjs implements DayjsInstance {
  private _date: Date;
  
  constructor(input?: Date | string | number | DayjsInstance | DateInput) {
    if (input instanceof Dayjs) {
      this._date = cloneDate(input._date);
    } else if (input instanceof Date) {
      this._date = cloneDate(input);
    } else if (input && typeof input === 'object' && !Array.isArray(input)) {
      // 处理 DateInput 对象
      const dateInput = input as DateInput;
      const {
        year = new Date().getFullYear(),
        month = 0,
        day = 1,
        hour = 0,
        minute = 0,
        second = 0,
        millisecond = 0
      } = dateInput;
      this._date = new Date(year, month, day, hour, minute, second, millisecond);
    } else {
      const parsed = parseDate(input);
      if (parsed) {
        this._date = parsed;
      } else if (input === undefined || input === null) {
        this._date = new Date();
      } else {
        // 对于无效输入，创建无效日期
        this._date = new Date('invalid');
      }
    }
  }
  
  // 获取/设置年份
  year(): number;
  year(value: number): DayjsInstance;
  year(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getFullYear();
    }
    const cloned = this._clone();
    cloned._date.setFullYear(value);
    return cloned;
  }
  
  // 获取/设置月份 (0-11)
  month(): number;
  month(value: number): DayjsInstance;
  month(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getMonth();
    }
    const cloned = this._clone();
    cloned._date.setMonth(value);
    return cloned;
  }
  
  // 获取/设置日期
  day(): number;
  day(value: number): DayjsInstance;
  day(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getDate();
    }
    const cloned = this._clone();
    cloned._date.setDate(value);
    return cloned;
  }
  
  // 获取/设置小时
  hour(): number;
  hour(value: number): DayjsInstance;
  hour(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getHours();
    }
    const cloned = this._clone();
    cloned._date.setHours(value);
    return cloned;
  }
  
  // 获取/设置分钟
  minute(): number;
  minute(value: number): DayjsInstance;
  minute(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getMinutes();
    }
    const cloned = this._clone();
    cloned._date.setMinutes(value);
    return cloned;
  }
  
  // 获取/设置秒
  second(): number;
  second(value: number): DayjsInstance;
  second(value?: number): number | DayjsInstance {
    if (value === undefined) {
      return this._date.getSeconds();
    }
    const cloned = this._clone();
    cloned._date.setSeconds(value);
    return cloned;
  }
  
  // 添加时间
  add(value: number, unit: UnitType): DayjsInstance {
    const cloned = this._clone();
    
    switch (unit) {
      case 'year':
        cloned._date.setFullYear(this._date.getFullYear() + value);
        break;
      case 'month':
        cloned._date.setMonth(this._date.getMonth() + value);
        break;
      case 'day':
        cloned._date.setDate(this._date.getDate() + value);
        break;
      case 'hour':
        cloned._date.setHours(this._date.getHours() + value);
        break;
      case 'minute':
        cloned._date.setMinutes(this._date.getMinutes() + value);
        break;
      case 'second':
        cloned._date.setSeconds(this._date.getSeconds() + value);
        break;
      case 'millisecond':
        cloned._date.setMilliseconds(this._date.getMilliseconds() + value);
        break;
    }
    
    return cloned;
  }
  
  // 减少时间
  subtract(value: number, unit: UnitType): DayjsInstance {
    return this.add(-value, unit);
  }
  
  // 获取单位开始时间
  startOf(unit: UnitType): DayjsInstance {
    const cloned = this._clone();
    cloned._date = utilStartOf(this._date, unit);
    return cloned;
  }
  
  // 获取单位结束时间
  endOf(unit: UnitType): DayjsInstance {
    const cloned = this._clone();
    cloned._date = utilEndOf(this._date, unit);
    return cloned;
  }
  
  // 格式化
  format(template?: string): string {
    return formatDate(this._date, template);
  }
  
  // 转换为 Date 对象
  toDate(): Date {
    return cloneDate(this._date);
  }
  
  // 获取时间戳
  valueOf(): number {
    return this._date.getTime();
  }
  
  // 转换为字符串
  toString(): string {
    return this._date.toString();
  }
  
  // 转换为 ISO 字符串
  toISOString(): string {
    return this._date.toISOString();
  }
  
  // 比较是否相同
  isSame(date: DayjsInstance | Date | string, unit?: UnitType): boolean {
    const otherDate = this._normalizeDate(date);
    if (!unit) {
      return this._date.getTime() === otherDate.getTime();
    }
    
    const thisStart = utilStartOf(this._date, unit);
    const otherStart = utilStartOf(otherDate, unit);
    return thisStart.getTime() === otherStart.getTime();
  }
  
  // 比较是否在之前
  isBefore(date: DayjsInstance | Date | string, unit?: UnitType): boolean {
    const otherDate = this._normalizeDate(date);
    if (!unit) {
      return this._date.getTime() < otherDate.getTime();
    }
    
    const thisStart = utilStartOf(this._date, unit);
    const otherStart = utilStartOf(otherDate, unit);
    return thisStart.getTime() < otherStart.getTime();
  }
  
  // 比较是否在之后
  isAfter(date: DayjsInstance | Date | string, unit?: UnitType): boolean {
    const otherDate = this._normalizeDate(date);
    if (!unit) {
      return this._date.getTime() > otherDate.getTime();
    }
    
    const thisStart = utilStartOf(this._date, unit);
    const otherStart = utilStartOf(otherDate, unit);
    return thisStart.getTime() > otherStart.getTime();
  }
  
  // 检查是否有效
  isValid(): boolean {
    return !isNaN(this._date.getTime());
  }
  
  // 检查是否闰年
  isLeapYear(): boolean {
    return utilIsLeapYear(this._date.getFullYear());
  }
  
  // 获取月份天数
  daysInMonth(): number {
    return getDaysInMonth(this._date.getFullYear(), this._date.getMonth());
  }
  
  // 私有方法：克隆实例
  private _clone(): Dayjs {
    return new Dayjs(this._date);
  }
  
  // 私有方法：标准化日期
  private _normalizeDate(date: DayjsInstance | Date | string): Date {
    if (date instanceof Dayjs) {
      return date._date;
    }
    const parsed = parseDate(date);
    return parsed || new Date();
  }
}
