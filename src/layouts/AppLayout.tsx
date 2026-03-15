import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { Flex, Layout, Space, theme as antdTheme } from 'antd'
import { type PropsWithChildren, useCallback, useState } from 'react'

import HeaderButton from './HeaderButton'

export default function AppLayout({ children }: PropsWithChildren) {
  const { token } = antdTheme.useToken()

  const [collapsed, setCollapsed] = useState(false)
  const toggleCollapsed = useCallback(() => setCollapsed(!collapsed), [collapsed])

  return (
    <Layout hasSider style={{ height: '100vh' }}>
      <Layout.Sider width={240} collapsed={collapsed} />
      <Layout>
        <Layout.Header
          style={{
            background: token.colorBgContainer,
            color: token.colorText,
            padding: 0,
          }}
        >
          <Flex align="center" justify="space-between">
            <Space>
              <HeaderButton
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={toggleCollapsed}
              />
            </Space>
          </Flex>
        </Layout.Header>
        <Layout.Content>{children}</Layout.Content>
      </Layout>
    </Layout>
  )
}
