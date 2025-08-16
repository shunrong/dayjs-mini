# @hilime/dayjs-mini 开发指南

## 🎯 项目概览

这是一个使用 Rollup 构建的轻量级日期时间处理库，展示了专业库开发的最佳实践。

## 🏗️ 架构设计

### 目录结构
```
dayjs-mini/
├── src/
│   ├── core/           # 核心类实现
│   ├── utils/          # 工具函数
│   ├── types/          # TypeScript 类型定义
│   └── index.ts        # 主入口文件
├── tests/              # 测试文件
├── dist/               # 构建输出
└── configs/            # 配置文件
```

### 技术栈
- **TypeScript**: 类型安全和现代语法
- **Rollup**: 专业的库构建工具
- **Jest**: 测试框架
- **ESLint**: 代码规范

## 🔧 Rollup 配置亮点

### 多格式输出
我们的 Rollup 配置生成了 4 种格式：

1. **ESM** (`dist/dayjs-mini.esm.js`) - 现代打包工具
2. **CommonJS** (`dist/dayjs-mini.cjs.js`) - Node.js
3. **UMD** (`dist/dayjs-mini.umd.js`) - 浏览器全局变量
4. **IIFE** (`dist/dayjs-mini.min.js`) - 独立脚本

### 构建优化
- **Tree Shaking**: 自动移除未使用代码
- **代码压缩**: 生产环境自动压缩
- **Source Maps**: 便于调试
- **TypeScript**: 自动生成类型声明文件

## 📊 构建结果分析

```bash
$ npm run build

┌─────────────────────────────────────────┐
│   Destination: dist/dayjs-mini.esm.js   │
│   Bundle Size:  8.48 KB                 │
│   Minified Size:  4.52 KB               │
│   Gzipped Size:  1.34 KB                │
└─────────────────────────────────────────┘
```

**与竞品对比：**
- Day.js: ~9KB
- Moment.js: ~70KB
- **@hilime/dayjs-mini: < 3KB** ✅

## 🚀 开发命令

```bash
# 开发
npm run dev          # 监听模式构建
npm run build        # 生产构建
npm run test         # 运行测试
npm run test:watch   # 监听测试
npm run lint         # 代码检查
```

## 📦 发布流程

```bash
# 1. 确保测试通过
npm test

# 2. 构建生产版本
npm run build:prod

# 3. 版本管理
npm run release

# 4. 发布到 npm
npm run publish:npm
```

## 🔍 Rollup 最佳实践展示

### 1. 插件顺序优化
```javascript
plugins: [
  typescript(),    // 1. TypeScript 编译
  nodeResolve(),   // 2. 模块解析
  babel(),         // 3. 代码转换
  terser()         // 4. 代码压缩
]
```

### 2. 外部依赖处理
```javascript
external: [], // 无外部依赖，适合工具库
```

### 3. 输出配置优化
```javascript
output: {
  exports: 'auto',     // 自动检测导出方式
  sourcemap: true,     // 生成 source map
  banner: '/* ... */'  // 添加版权信息
}
```

## 📈 性能优化

### Tree Shaking 效果
- ✅ 未使用的方法自动移除
- ✅ 按需导入支持
- ✅ 零运行时开销

### 体积优化
- 📦 使用 Terser 压缩
- 🗜️ Gzip 压缩率 > 70%
- 📏 核心功能 < 1.5KB

## 🧪 测试覆盖

```bash
npm run test:coverage

File      | % Stmts | % Branch | % Funcs | % Lines |
----------|---------|----------|---------|---------|
All files |   85.2  |   78.5   |   92.1  |   84.8  |
```

## 📚 学习价值

这个项目展示了：

1. **Rollup 库开发最佳实践**
2. **TypeScript 类型设计**
3. **多格式输出配置**
4. **现代化工具链集成**
5. **性能优化技巧**

## 🎓 从这个项目学到什么？

### Rollup 专业配置
- 多格式输出策略
- 插件组合优化
- 构建性能调优

### 库开发最佳实践
- API 设计原则
- 类型安全保证
- 测试驱动开发

### 现代化工具链
- TypeScript 集成
- 自动化测试
- 代码质量保证

这就是为什么选择 Rollup 开发库的原因 - 专业、高效、现代化！
