const Navbar_Logo = ({ src, label, expanded, clickEvent }) => {
  return (
    <button
      type='button'
      className='navbar-logo'
      aria-label={label}
      aria-expanded={expanded}
      aria-controls='navbar-items'
      onClick={clickEvent}
    >
      <img src={src} alt='' />
    </button>
  )
}

export default Navbar_Logo
