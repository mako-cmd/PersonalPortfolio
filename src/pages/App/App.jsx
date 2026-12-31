import { useState } from 'react'
import { ConfigProvider, theme as antdTheme } from 'antd'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Theme_Toggle from '../../components/Theme/Theme_Toggle'
import useTheme from '../../components/Theme/useTheme'

//The antd modals and timeline take their colours from here, not the CSS
const ANTD_THEMES = {
  light: { algorithm: antdTheme.defaultAlgorithm },
  dark: {
    algorithm: antdTheme.darkAlgorithm,
    token: { colorBgElevated: '#172033' }
  }
}

const App = () => {
  //Shared so the navbar and the landing page open the same contact modal
  const [contactIsOpen, setContactIsOpen] = useState(false)

  const { theme, toggleTheme } = useTheme()

  const { pathname } = useLocation()
  const navigate = useNavigate()

  //The contact modal lives on the landing page, so go there first
  const openContact = () => {
    setContactIsOpen(true)
    if (pathname !== '/') navigate('/')
  }

  return (
    <ConfigProvider theme={ANTD_THEMES[theme]}>
      <div className='app overflow-x-hidden z-0'>
        <Navbar onContact={openContact} />
        <Theme_Toggle theme={theme} onToggle={toggleTheme} />
        <Outlet context={{ contactIsOpen, setContactIsOpen }} />
      </div>
    </ConfigProvider>
  )
}

export default App
