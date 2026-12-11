import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../../context/UserAuthContext';
import { BookMarkIcon, CloseIcon, MenuIcon } from '../Icons/LibraryIcons';

const NAV_ITEMS = [
  { to: '/home', label: 'Beranda' },
  { to: '/newest', label: 'Buku Terbaru' },
  { to: '/jenis-buku', label: 'Jenis Buku' },
  { to: '/koleksi-buku', label: 'Koleksi' },
];

function getInitials(displayName?: string | null, email?: string | null): string {
  const source = (displayName || email || 'NP').trim();
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function Navbar() {
  const { user, logOut } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const userToggleRef = useRef<HTMLButtonElement>(null);
  const userMenuWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setAvatarFailed(false);
  }, [user?.photoURL]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (userMenuOpen) {
        setUserMenuOpen(false);
        userToggleRef.current?.focus();
      }
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuOpen &&
        userMenuWrapRef.current &&
        !userMenuWrapRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userMenuOpen, mobileMenuOpen]);

  async function handleLogout() {
    try {
      await logOut();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Gagal keluar dari akun:', error);
    }
  }

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Pembaca';
  const showPhoto = Boolean(user?.photoURL && !avatarFailed);

  return (
    <header className="np-header">
      <a className="np-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>

      <div className="np-container np-nav-inner">
        <Link className="np-brand" to="/home">
          <span className="np-brand-mark" aria-hidden="true">
            <BookMarkIcon />
          </span>
          <span>NetPus</span>
        </Link>

        <nav aria-label="Navigasi utama">
          <ul className="np-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `np-nav-link${isActive ? ' is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="np-nav-actions" ref={userMenuWrapRef}>
          <button
            ref={menuToggleRef}
            type="button"
            className="np-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
          </button>

          <button
            ref={userToggleRef}
            type="button"
            className="np-user-trigger"
            aria-expanded={userMenuOpen}
            aria-haspopup="true"
            aria-label={`Menu akun ${displayName}`}
            onClick={() => setUserMenuOpen((prev) => !prev)}
          >
            {showPhoto ? (
              <img
                src={user?.photoURL ?? ''}
                alt={`Foto profil ${displayName}`}
                width={32}
                height={32}
                className="np-avatar"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <span className="np-avatar-initials" aria-hidden="true">
                {getInitials(user?.displayName, user?.email)}
              </span>
            )}
            <span className="np-user-name">{displayName}</span>
          </button>

          {userMenuOpen && (
            <div className="np-user-dropdown" role="region" aria-label="Detail akun">
              <div className="np-user-meta">
                <p className="np-user-meta-title">{displayName}</p>
                {user?.email && (
                  <p className="np-user-meta-email">{user.email}</p>
                )}
              </div>
              <button
                type="button"
                className="np-btn np-btn-danger-outline"
                onClick={handleLogout}
              >
                Keluar dari Akun
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`np-mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
      >
        <nav className="np-container" aria-label="Navigasi seluler">
          <ul className="np-mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `np-mobile-nav-link${isActive ? ' is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
