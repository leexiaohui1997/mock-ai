import { ConfigProvider } from 'antd'
import type { PropsWithChildren } from 'react'

import { createAntdTheme } from '../theme/createAntdTheme'

/**
 * 全局 Provider 组件
 * 说明：统一注入 Antd 主题和后续全局上下文
 */
export function AppProviders({ children }: PropsWithChildren) {
  return <ConfigProvider theme={createAntdTheme()}>{children}</ConfigProvider>
}
