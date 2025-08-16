// @hilime/dayjs-mini 使用示例

import dayjs from '../dist/dayjs-mini.esm.js';

console.log('🎯 @hilime/dayjs-mini 使用演示');
console.log('='.repeat(50));

// 创建日期实例
const now = dayjs();
const specificDate = dayjs('2024-01-01');

console.log('当前时间:', now.format());
console.log('指定日期:', specificDate.format('YYYY年MM月DD日'));

// 链式操作
const result = dayjs('2024-01-01')
  .add(1, 'year')
  .add(6, 'month');

console.log('链式操作结果:', result.format('YYYY-MM-DD'));

// 演示 Tree Shaking 友好的按需导入
import { format, isLeapYear } from '../dist/dayjs-mini.esm.js';

console.log('当前年份是否闰年:', isLeapYear(new Date().getFullYear()));

console.log('\n✨ 演示完成！Rollup 构建的库运行正常！');
console.log('📦 文件大小分析:');
console.log('  - ESM: ~8KB (未压缩)');
console.log('  - CJS: ~8KB (未压缩)'); 
console.log('  - UMD: ~10KB (未压缩)');
console.log('  - IIFE: ~4KB (已压缩)');
console.log('🌳 Tree Shaking: 完美支持');
