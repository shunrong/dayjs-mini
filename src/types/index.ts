// 类型定义文件

export type UnitType = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second' | 'millisecond';

export type FormatType = 'YYYY' | 'MM' | 'DD' | 'HH' | 'mm' | 'ss' | 'SSS';

export interface DateInput {
  year?: number;
  month?: number;
  day?: number;
  hour?: number;
  minute?: number;
  second?: number;
  millisecond?: number;
}

export interface DayjsInstance {
  // 获取/设置
  year(): number;
  year(value: number): DayjsInstance;
  month(): number;
  month(value: number): DayjsInstance;
  day(): number;
  day(value: number): DayjsInstance;
  hour(): number;
  hour(value: number): DayjsInstance;
  minute(): number;
  minute(value: number): DayjsInstance;
  second(): number;
  second(value: number): DayjsInstance;
  
  // 操作
  add(value: number, unit: UnitType): DayjsInstance;
  subtract(value: number, unit: UnitType): DayjsInstance;
  startOf(unit: UnitType): DayjsInstance;
  endOf(unit: UnitType): DayjsInstance;
  
  // 格式化
  format(template?: string): string;
  toDate(): Date;
  valueOf(): number;
  toString(): string;
  toISOString(): string;
  
  // 比较
  isSame(date: DayjsInstance | Date | string, unit?: UnitType): boolean;
  isBefore(date: DayjsInstance | Date | string, unit?: UnitType): boolean;
  isAfter(date: DayjsInstance | Date | string, unit?: UnitType): boolean;
  
  // 查询
  isValid(): boolean;
  isLeapYear(): boolean;
  daysInMonth(): number;
}

export interface DayjsStatic {
  (date?: Date | string | number | DayjsInstance | DateInput): DayjsInstance;
  isValid(date: any): boolean;
  unix(timestamp: number): DayjsInstance;
  utc(date?: Date | string | number | DayjsInstance): DayjsInstance;
}
