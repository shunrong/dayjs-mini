// Rollup 配置 - 专业库开发配置
import { nodeResolve } from '@rollup/plugin-node-resolve';
import { babel } from '@rollup/plugin-babel';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import filesize from 'rollup-plugin-filesize';

const isProduction = process.env.NODE_ENV === 'production';

// 基础配置
const baseConfig = {
  input: 'src/index.ts',
  external: [], // 无外部依赖，全部打包
  plugins: [
    // TypeScript 编译
    typescript({
      declaration: true,
      declarationDir: 'dist',
      exclude: ['**/*.test.ts', '**/*.spec.ts']
    }),
    
    // 解析模块
    nodeResolve(),
    
    // Babel 转译
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
      extensions: ['.js', '.ts'],
      presets: [
        ['@babel/preset-env', {
          targets: {
            browsers: ['> 1%', 'last 2 versions', 'not dead']
          }
        }],
        '@babel/preset-typescript'
      ]
    }),
    
    // 文件大小报告
    filesize({
      showMinifiedSize: true,
      showGzippedSize: true
    })
  ]
};

// 多格式输出配置
const builds = [
  // ES Module - 现代打包工具使用
  {
    ...baseConfig,
    output: {
      file: 'dist/dayjs-mini.esm.js',
      format: 'es',
      sourcemap: true
    },
    plugins: [
      ...baseConfig.plugins,
      // 生产环境压缩
      isProduction && terser({
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log']
        },
        mangle: {
          properties: false // 保持属性名不被混淆
        }
      })
    ].filter(Boolean)
  },
  
  // CommonJS - Node.js 使用
  {
    ...baseConfig,
    output: {
      file: 'dist/dayjs-mini.cjs.js',
      format: 'cjs',
      sourcemap: true,
      exports: 'auto'
    },
    plugins: [
      ...baseConfig.plugins,
      isProduction && terser()
    ].filter(Boolean)
  },
  
  // UMD - 浏览器直接使用
  {
    ...baseConfig,
    output: {
      file: 'dist/dayjs-mini.umd.js',
      format: 'umd',
      name: 'DayjsMini',
      sourcemap: true,
      // UMD 横幅信息
      banner: `/*! 
 * @hilime/dayjs-mini v${process.env.npm_package_version || '0.1.0'}
 * (c) 2024 hilime
 * Released under the MIT License.
 */`
    },
    plugins: [
      ...baseConfig.plugins,
      isProduction && terser({
        format: {
          comments: /^!/  // 保留版权注释
        }
      })
    ].filter(Boolean)
  },
  
  // IIFE - 独立浏览器脚本
  {
    ...baseConfig,
    output: {
      file: 'dist/dayjs-mini.min.js',
      format: 'iife',
      name: 'DayjsMini',
      sourcemap: true
    },
    plugins: [
      ...baseConfig.plugins,
      // 总是压缩 IIFE 版本
      terser({
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      })
    ]
  }
];

export default builds;
