import { BrowserRouter, Route, Routes } from 'react-router-dom'

import AppLayout from '../layouts/AppLayout'
import MessageList from '../pages/message-list'

/**
 * 应用路由入口
 * 说明：定义路由结构与统一布局组件
 */
export default function AppRouter() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/message/list" element={<MessageList />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}
