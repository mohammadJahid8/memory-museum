import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { buttonClasses } from '../ui/Button';
import { cn } from '../../lib/cn';

const LINK_BASE =
  'relative py-[0.3rem] text-[0.95rem] text-taupe transition-colors duration-150 hover:text-ink';
const LINK_ACTIVE =
  "text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-sm after:bg-rust after:content-['']";

function navLink(isActive: boolean): string {
  return cn(LINK_BASE, isActive && LINK_ACTIVE);
}

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[rgba(245,239,226,0.86)] backdrop-blur-[8px]">
      <div className="container flex min-h-[72px] items-center justify-between gap-6 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[0.6rem] max-[760px]:py-[0.8rem]">
        <Link to="/" className="flex items-center gap-[0.7rem]">
          <span className="font-display text-[1.12rem] font-medium tracking-[-0.01em] max-[760px]:text-base">
            The Lost &amp; Found Memory Museum
          </span>
        </Link>

        <nav
          className="flex items-center gap-[1.4rem] max-[760px]:flex-wrap max-[760px]:gap-[1.1rem]"
          aria-label="Primary"
        >
          <NavLink to="/" end className={({ isActive }) => navLink(isActive)}>
            Browse
          </NavLink>

          {user ? (
            <>
              <NavLink to="/posts/new" className={({ isActive }) => navLink(isActive)}>
                New Post
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => navLink(isActive)}>
                Profile
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="py-[0.3rem] text-[0.95rem] text-taupe transition-colors duration-150 hover:text-rust"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => navLink(isActive)}>
                Login
              </NavLink>
              <Link to="/register" className={buttonClasses('accent', 'sm')}>
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
