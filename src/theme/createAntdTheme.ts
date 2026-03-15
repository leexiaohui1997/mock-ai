import { theme as antdTheme, type ThemeConfig } from 'antd'

/**
 * 创建 Ant Design 主题配置
 * 说明：集中管理主题 Token（主色、圆角等），供全局注入
 */
export function createAntdTheme(): ThemeConfig {
  return {
    cssVar: { key: 'ant' },
    algorithm: antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: '#008bb9ff',
      borderRadius: 8,
    },
  }
}
