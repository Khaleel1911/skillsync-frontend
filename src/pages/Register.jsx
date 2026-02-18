import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import logo from "../assets/logo_one_without_bg.png";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    rollNumber: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = form.fullName && form.rollNumber && form.email && form.password;

  return (
    <div className="auth-shell flex animate-fadeIn overflow-hidden">
      {/* Form Section - Full Width */}
      <div className="w-full flex items-center justify-center px-6 sm:px-8 lg:px-12 bg-[var(--color-bg)] animate-slideUp">
        <div className="w-full max-w-md">
          {/* Form Card */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-[var(--color-border)] shadow-xl p-6 lg:p-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-[var(--color-text)] mb-0.5">Create Account</h1>
            <p className="text-[var(--color-muted)] mb-4 text-xs lg:text-sm">Join our community of innovators</p>

            <form onSubmit={handleSubmit} className="space-y-2.5">
              {/* Full Name Field */}
              <div className="space-y-0.5">
                <label htmlFor="fullName" className="block text-xs lg:text-sm font-semibold text-[var(--color-text)]">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-xs lg:text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                />
              </div>

              {/* Roll Number Field */}
              <div className="space-y-0.5">
                <label htmlFor="rollNumber" className="block text-xs lg:text-sm font-semibold text-[var(--color-text)]">
                  Roll Number
                </label>
                <input
                  id="rollNumber"
                  name="rollNumber"
                  type="text"
                  value={form.rollNumber}
                  onChange={handleChange}
                  placeholder="21BCE1234"
                  required
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-xs lg:text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-0.5">
                <label htmlFor="email" className="block text-xs lg:text-sm font-semibold text-[var(--color-text)]">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@university.edu"
                  required
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-xs lg:text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                />
              </div>

              {/* Phone Number Field */}
              <div className="space-y-0.5">
                <label htmlFor="phoneNumber" className="block text-xs lg:text-sm font-semibold text-[var(--color-text)]">
                  Phone <span className="text-[var(--color-muted)] font-normal text-xs">(Opt)</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-xs lg:text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-0.5">
                <label htmlFor="password" className="block text-xs lg:text-sm font-semibold text-[var(--color-text)]">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-white/50 text-[var(--color-text)] placeholder-[var(--color-muted)] text-xs lg:text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white hover:border-[var(--color-primary)]/50 pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors duration-200"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="text-xs text-[var(--color-muted)] mt-0.5">Min 8 characters</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-2 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 animate-slideDown">
                  <p className="text-[var(--color-error)] text-xs font-medium">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !isFormValid}
                className="w-full py-1.5 px-3 rounded-lg font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-xl flex items-center justify-center text-xs lg:text-sm"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-2.5 h-2.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1.5"></span>
                    Creating...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              {/* Terms */}
              <p className="text-center text-xs text-[var(--color-muted)]">
                By creating an account, you agree to our{" "}
                <Link to="/terms" className="text-[var(--color-primary)] hover:underline">
                  Terms
                </Link>
              </p>
            </form>

            {/* Divider */}
            <div className="my-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-[var(--color-border)]"></div>
              <span className="text-xs text-[var(--color-muted)] font-medium">Have account?</span>
              <div className="h-px flex-1 bg-[var(--color-border)]"></div>
            </div>

            {/* Login Link */}
            <Link
              to="/login"
              className="block w-full py-1.5 px-3 rounded-lg font-semibold text-center text-[var(--color-primary)] border-2 border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-xs lg:text-sm"
            >
              Sign In Instead
            </Link>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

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

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Register;