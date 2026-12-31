import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'

const App = () => {
  //Shared so the navbar and the landing page open the same contact modal
  const [contactIsOpen, setContactIsOpen] = useState(false)

  const { pathname } = useLocation()
  const navigate = useNavigate()

  //The contact modal lives on the landing page, so go there first
  const openContact = () => {
    setContactIsOpen(true)
    if (pathname !== '/') navigate('/')
  }

  return (
    <>
      <div className=' overflow-x-hidden bg-gray-200 z-0'>
        <Navbar onContact={openContact} />
        <Outlet context={{ contactIsOpen, setContactIsOpen }} />
      </div>
    </>
  )
}

export default App
