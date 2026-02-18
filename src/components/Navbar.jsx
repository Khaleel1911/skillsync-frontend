import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo_one_without_bg.png";
import { useAuth } from "../context/AuthContext";
import { Menu, X, LogOut, ChevronDown } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50">
      {/* Navbar Container */}
      <div className="bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-soft)] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <NavLink
              to="/"
              className="flex items-center gap-3 group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={logo}
                  alt="SkillSync"
                  className="h-12 w-auto object-contain relative transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-black text-white tracking-tight">SkillSync</h1>
                <p className="text-xs text-white/70 font-semibold">Connect & Collaborate</p>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {!user ? (
                <div className="flex items-center gap-4">
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `relative px-6 py-2.5 font-bold text-sm transition-all duration-300 group ${
                        isActive
                          ? "text-white"
                          : "text-white hover:text-white"
                      }`
                    }
                  >
                    <span className="relative z-10">Login</span>
                    <span className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  </NavLink>

                  <NavLink
                    to="/register"
                    className={({ isActive }) =>
                      `px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
                        isActive
                          ? "bg-white text-[var(--color-primary)] shadow-xl"
                          : "bg-white text-[var(--color-primary)] hover:shadow-xl hover:scale-105"
                      }`
                    }
                  >
                    Register
                  </NavLink>
                </div>
              ) : (
                <>
                  {/* Main Navigation Links */}
                  <div className="flex items-center gap-2">
                    <NavLink
                      to="/"
                      className={({ isActive }) =>
                        `relative px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 group ${
                          isActive
                            ? "text-white bg-white/20"
                            : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      Home
                    </NavLink>

                    <NavLink
                      to="/projects"
                      className={({ isActive }) =>
                        `relative px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 group ${
                          isActive
                            ? "text-white bg-white/20"
                            : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      Projects
                    </NavLink>

                    <NavLink
                      to="/exchanges"
                      className={({ isActive }) =>
                        `relative px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 group ${
                          isActive
                            ? "text-white bg-white/20"
                            : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      Skills
                    </NavLink>

                    <NavLink
                      to="/dashboard"
                      className={({ isActive }) =>
                        `relative px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 group ${
                          isActive
                            ? "text-white bg-white/20"
                            : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      Dashboard
                    </NavLink>
                  </div>

                  {/* User Dropdown */}
                  <div className="relative ml-6 pl-6 border-l border-white/20">
                    <button
                      type="button"
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 group"
                    >
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">{user?.fullName || "User"}</p>
                        <p className="text-xs text-white/70">{user?.role || "Member"}</p>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`text-white transition-transform duration-300 ${
                          userDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-[var(--color-border)] overflow-hidden animate-slideDown">
                        {/* User Info */}
                        <div className="px-4 py-3 bg-[var(--color-primary)]/5 border-b border-[var(--color-border)]">
                          <p className="text-sm font-bold text-[var(--color-text)]">
                            {user?.fullName || "User"}
                          </p>
                          <p className="text-xs text-[var(--color-muted)]">{user?.email}</p>
                        </div>

                        {/* Dropdown Items */}
                        <NavLink
                          to="/profile"
                          className={({ isActive }) =>
                            `block px-4 py-3 font-semibold text-sm transition-all duration-300 ${
                              isActive
                                ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                                : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/5"
                            }`
                          }
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          My Profile
                        </NavLink>

                        <button
                          type="button"
                          onClick={() => {
                            handleLogout();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 font-semibold text-sm text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-all duration-300 border-t border-[var(--color-border)] flex items-center gap-2"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-white hover:bg-white/20 rounded-lg transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl border-b border-[var(--color-border)] animate-slideDown">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-2">
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold text-center transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold text-center transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-primary)] border-2 border-[var(--color-primary)]"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </NavLink>
              </>
            ) : (
              <>
                {/* User Info Card */}
                <div className="px-4 py-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-soft)] rounded-lg mb-2">
                  <p className="text-sm font-bold text-white">{user?.fullName || "User"}</p>
                  <p className="text-xs text-white/80">{user?.email}</p>
                </div>

                {/* Navigation Items */}
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/projects"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Projects
                </NavLink>

                <NavLink
                  to="/exchanges"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Skills
                </NavLink>

                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </NavLink>

                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile
                </NavLink>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-3 rounded-lg font-bold text-white bg-[var(--color-error)] hover:bg-[var(--color-error)]/90 transition-all duration-300 mt-4 flex items-center justify-center gap-2"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;