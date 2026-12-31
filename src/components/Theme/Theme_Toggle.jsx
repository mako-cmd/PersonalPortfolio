import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import './Theme_Toggle.css'

const Theme_Toggle = ({ theme, onToggle }) => {
  const dark = theme === 'dark'
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type='button'
      className='theme-toggle'
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      {dark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
    </button>
  )
}

export default Theme_Toggle
