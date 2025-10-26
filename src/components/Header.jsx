import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user && user.role === 'admin';
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="logo w-10 h-10 rounded-full bg-gradient-to-br from-neon-1 to-neon-2 p-1 shadow-md flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12h18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              <path d="M6 8v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              <path d="M18 8v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
            </svg>
          </div>
          <h1 className="text-white font-display text-lg">La Vieja Estación</h1>
        </div>

        <div className="flex items-center gap-3">
          <input
            aria-label="Buscar"
            className="bg-[rgba(255,255,255,0.03)] placeholder:text-[var(--muted)] text-sm px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--neon-1)]"
            placeholder="Buscar producto..."
          />
          <Link to="/dashboard/mesas" className="neon-btn">
            Nuevo pedido
          </Link>
          <button className="text-sm text-[var(--muted)]">Perfil</button>
        </div>
      </div>

      <nav className="nav-container">
        <div className="nav-links">
          <NavLink to="/" className="nav-link">
            🏠 Inicio
          </NavLink>

          {!user && (
            <NavLink to="/login" className="nav-link">
              🔑 Login
            </NavLink>
          )}

          {isAdmin && (
            <>
              <NavLink to="/admin/" className="nav-link admin-link">
                ⚙️ Admin
              </NavLink>
              <NavLink to="/admin/users" className="nav-link admin-link">
                👥 Usuarios
              </NavLink>
              <NavLink to="/admin/products" className="nav-link admin-link">
                📦 Productos
              </NavLink>
            </>
          )}
        </div>

        {user && (
          <div className="nav-user">
            <span className="user-welcome">
              ¡Hola, {user.name}! <span className="user-role">({user.role})</span>
            </span>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem('user');
                navigate('/login');
              }}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}