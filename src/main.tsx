import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { TaskList } from './pages/taskList/index.tsx'
import { FocusSession } from './pages/focusSession/index.tsx'
import { Settings } from './pages/settings/index.tsx'
import { Statistics } from './pages/statistics/index.tsx'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
import { Container } from './components/container/index.tsx'
import { TimerProvider } from './components/timerProvider/index.tsx' 

const router = createBrowserRouter([
  {
    path: '/',
    element: <Container><TaskList /></Container>
  },
  {
    path: '/session',
    element: <Container><FocusSession /></Container>
  },
  {
    path: '/settings',
    element: <Container><Settings /></Container>
  },
  {
    path: '/statistics',
    element: <Container><Statistics /></Container>
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <TimerProvider>
        <RouterProvider router={router} />
      </TimerProvider>
    </Provider>
  </StrictMode>,
)