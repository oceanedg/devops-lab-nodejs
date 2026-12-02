// components/NavBar.jsx
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/batches', label: 'Batches' },
  { to: '/markdowns', label: 'Markdowns' },
  { to: '/sales', label: 'Sales' },
]

export default function NavBar() {
  return (
    <nav className="nav">
      {LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.to === '/'}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}
