import { Flex, Layout, Space, theme } from 'antd'
import { type PropsWithChildren } from 'react'

const { Header, Content } = Layout

export default function AppLayout({ children }: PropsWithChildren) {
  const { token } = theme.useToken()

  return (
    <Layout style={{ height: '100vh' }}>
      <Header
        style={{
          background: token.colorBgBase,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          padding: '0 24px',
        }}
      >
        <Flex align="center">
          <Space>
            <a href="/">
              <h1
                style={{
                  margin: 0,
                  fontSize: 20,
                  color: token.colorPrimary,
                }}
              >
                MockAi
              </h1>
            </a>
          </Space>
        </Flex>
      </Header>

      <Layout>
        <Content>{children}</Content>
      </Layout>
    </Layout>
  )
}
