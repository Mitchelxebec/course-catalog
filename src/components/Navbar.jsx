import { NavLink, Link } from 'react-router'
import techyJaunt from '../assets/techy_jaunt_logo.svg'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    [
      'text-sm font-medium px-3 py-1.5 rounded-lg transition-colors duration-150 whitespace-nowrap',
      isActive
        ? 'bg-[#eef2ff] text-[#6366f1]'
        : 'text-[#71717a] hover:bg-[#f5f5f7] hover:text-[#18181b]',
    ].join(' ')

  return (
    <nav
      className="bg-white border-b border-[#e4e4e7] sticky top-0 z-10"
      aria-label="Main navigation"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        {/* Top row: logo + links */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 py-3 sm:py-0 sm:h-16 gap-2">

          {/* Logo */}
          <Link to="/" className="shrink-0 self-start sm:self-auto">
            <img
              src={techyJaunt}
              alt="TechyJaunt Courses"
              className="h-8 w-auto"
            />
          </Link>

          {/* Nav links — scroll horizontally on very small screens */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
            <NavLink to="/" end className={linkClass}>
              All Courses
            </NavLink>
            <NavLink to="/category/Beginner" className={linkClass}>
              Beginner
            </NavLink>
            <NavLink to="/category/Intermediate" className={linkClass}>
              Intermediate
            </NavLink>
          </div>

        </div>
      </div>
    </nav>
  )
}
