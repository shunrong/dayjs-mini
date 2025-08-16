// 主入口文件 - 导出所有公共 API

import { Dayjs } from './core/dayjs';
import { DayjsStatic, DayjsInstance, UnitType, DateInput } from './types';
import { parseDate } from './utils';

// 工厂函数 - 创建 Dayjs 实例
function dayjs(input?: Date | string | number | DayjsInstance | DateInput): DayjsInstance {
  return new Dayjs(input);
}

// 静态方法
dayjs.isValid = function(date: any): boolean {
  const parsed = parseDate(date);
  return parsed !== null && !isNaN(parsed.getTime());
};

dayjs.unix = function(timestamp: number): DayjsInstance {
  return new Dayjs(timestamp * 1000);
};

dayjs.utc = function(date?: Date | string | number | DayjsInstance): DayjsInstance {
  const instance = new Dayjs(date);
  // 简单的 UTC 处理，实际应用中可能需要更复杂的实现
  return instance;
};

// 类型声明
const dayjsTyped = dayjs as DayjsStatic;

// 默认导出
export default dayjsTyped;

// 命名导出
export { dayjs };
export { Dayjs };

// 导出类型
export type { DayjsInstance, DayjsStatic, UnitType, DateInput };

// 导出工具函数供高级用户使用
export {
  formatDate as format,
  isLeapYear,
  getDaysInMonth,
  padZero
} from './utils';

// 版本信息
export const version = '0.1.0';

// 库信息
export const info = {
  name: '@hilime/dayjs-mini',
  version,
  description: '轻量级的日期时间处理库',
  author: 'hilime',
  homepage: 'https://github.com/shunrong/dayjs-mini'
};
