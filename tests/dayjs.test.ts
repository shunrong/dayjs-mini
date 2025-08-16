// 测试文件

import dayjs, { Dayjs } from '../src/index';

describe('Dayjs', () => {
  describe('Constructor', () => {
    test('should create instance with current date when no input', () => {
      const instance = dayjs();
      expect(instance).toBeInstanceOf(Dayjs);
      expect(instance.isValid()).toBe(true);
    });
    
    test('should create instance from string', () => {
      const instance = dayjs('2024-01-01');
      expect(instance.year()).toBe(2024);
      expect(instance.month()).toBe(0); // 0-based month
      expect(instance.day()).toBe(1);
    });
    
    test('should create instance from Date object', () => {
      const date = new Date(2024, 0, 1);
      const instance = dayjs(date);
      expect(instance.year()).toBe(2024);
      expect(instance.month()).toBe(0);
      expect(instance.day()).toBe(1);
    });
    
    test('should create instance from timestamp', () => {
      const timestamp = new Date(2024, 0, 1).getTime();
      const instance = dayjs(timestamp);
      expect(instance.year()).toBe(2024);
      expect(instance.month()).toBe(0);
      expect(instance.day()).toBe(1);
    });
  });
  
  describe('Getters and Setters', () => {
    const instance = dayjs('2024-06-15 14:30:45');
    
    test('should get year', () => {
      expect(instance.year()).toBe(2024);
    });
    
    test('should set year', () => {
      const newInstance = instance.year(2025);
      expect(newInstance.year()).toBe(2025);
      expect(instance.year()).toBe(2024); // 原实例不变
    });
    
    test('should get month', () => {
      expect(instance.month()).toBe(5); // 0-based
    });
    
    test('should set month', () => {
      const newInstance = instance.month(11);
      expect(newInstance.month()).toBe(11);
    });
    
    test('should get day', () => {
      expect(instance.day()).toBe(15);
    });
    
    test('should get hour', () => {
      expect(instance.hour()).toBe(14);
    });
    
    test('should get minute', () => {
      expect(instance.minute()).toBe(30);
    });
    
    test('should get second', () => {
      expect(instance.second()).toBe(45);
    });
  });
  
  describe('Manipulation', () => {
    test('should add time', () => {
      const instance = dayjs('2024-01-01');
      
      expect(instance.add(1, 'year').year()).toBe(2025);
      expect(instance.add(1, 'month').month()).toBe(1);
      expect(instance.add(1, 'day').day()).toBe(2);
      expect(instance.add(1, 'hour').hour()).toBe(1);
    });
    
    test('should subtract time', () => {
      const instance = dayjs('2024-01-01');
      
      expect(instance.subtract(1, 'year').year()).toBe(2023);
      expect(instance.subtract(1, 'month').month()).toBe(11);
    });
    
    test('should chain operations', () => {
      const result = dayjs('2024-01-01')
        .add(1, 'year')
        .add(2, 'month')
        .subtract(3, 'day');
      
      expect(result.year()).toBe(2025);
      expect(result.month()).toBe(1); // 2025-03-01 - 3 days = 2025-02-26
      expect(result.day()).toBe(26);  // 2025年2月有28天，所以是26号
    });
  });
  
  describe('Formatting', () => {
    test('should format date with default template', () => {
      const instance = dayjs('2024-01-01 12:30:45');
      expect(instance.format()).toBe('2024-01-01 12:30:45');
    });
    
    test('should format date with custom template', () => {
      const instance = dayjs('2024-01-01 09:05:03');
      expect(instance.format('YYYY/MM/DD')).toBe('2024/01/01');
      expect(instance.format('HH:mm:ss')).toBe('09:05:03');
    });
  });
  
  describe('Comparison', () => {
    const date1 = dayjs('2024-01-01');
    const date2 = dayjs('2024-01-02');
    const date3 = dayjs('2024-01-01');
    
    test('should compare isSame', () => {
      expect(date1.isSame(date3)).toBe(true);
      expect(date1.isSame(date2)).toBe(false);
    });
    
    test('should compare isBefore', () => {
      expect(date1.isBefore(date2)).toBe(true);
      expect(date2.isBefore(date1)).toBe(false);
    });
    
    test('should compare isAfter', () => {
      expect(date2.isAfter(date1)).toBe(true);
      expect(date1.isAfter(date2)).toBe(false);
    });
  });
  
  describe('Query', () => {
    test('should check if valid', () => {
      expect(dayjs('2024-01-01').isValid()).toBe(true);
      expect(dayjs('invalid-date').isValid()).toBe(false);
    });
    
    test('should check leap year', () => {
      expect(dayjs('2024-01-01').isLeapYear()).toBe(true);
      expect(dayjs('2023-01-01').isLeapYear()).toBe(false);
    });
    
    test('should get days in month', () => {
      expect(dayjs('2024-02-01').daysInMonth()).toBe(29); // Leap year
      expect(dayjs('2023-02-01').daysInMonth()).toBe(28);
      expect(dayjs('2024-01-01').daysInMonth()).toBe(31);
    });
  });
  
  describe('Static methods', () => {
    test('should validate date', () => {
      expect(dayjs.isValid('2024-01-01')).toBe(true);
      expect(dayjs.isValid('invalid')).toBe(false);
      expect(dayjs.isValid(new Date())).toBe(true);
    });
    
    test('should create from unix timestamp', () => {
      const timestamp = Math.floor(new Date('2024-01-01').getTime() / 1000);
      const instance = dayjs.unix(timestamp);
      expect(instance.year()).toBe(2024);
      expect(instance.month()).toBe(0);
      expect(instance.day()).toBe(1);
    });
  });
});
