//Renders a link when given somewhere to go, otherwise a button
const Navbar_Item = ({ label, link, clickEvent }) => {
  const Tag = link ? 'a' : 'button'

  return (
    <Tag
      className='navbar-item'
      href={link}
      type={link ? undefined : 'button'}
      onClick={clickEvent}
    >
      {label ?? 'Unlabeled'}
    </Tag>
  )
}

export default Navbar_Item
