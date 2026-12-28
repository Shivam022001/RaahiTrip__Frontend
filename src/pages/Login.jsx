import { GoogleLogin } from "@react-oauth/google";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Headphones,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Plane,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  useLoginExternalMutation,
  useLoginMutation,
} from "../features/auth/authApi";
import { setCredentials } from "../features/auth/authSlice";
import "./style/auth-animations.css";

/* =========================================
   ERROR HANDLING
========================================= */

const getErrorMessage = (error) => {
  if (!error) return "Something went wrong. Please try again.";

  const data = error?.data;

  if (typeof data?.detail === "string") return data.detail;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.title === "string") return data.title;

  if (data?.errors) {
    const firstError = Object.values(data.errors).flat()?.[0];
    if (firstError) return firstError;
  }

  if (error?.status === 401) return "Invalid email or password.";

  if (error?.status === 403) {
    return "Your account does not have permission to login.";
  }

  if (error?.status === 423) {
    return "Your account is temporarily locked. Please try again later.";
  }

  if (error?.status === "FETCH_ERROR") {
    return "Unable to connect to server. Please check your internet connection.";
  }

  return data?.message || "Login failed. Please try again.";
};

const isRegistrationRequired = (error) => {
  const message = [
    error?.data?.detail,
    error?.data?.message,
    error?.data?.title,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return (
    error?.status === 404 ||
    error?.status === 409 ||
    message.includes("register") ||
    message.includes("not registered") ||
    message.includes("account not found")
  );
};

const BENEFITS = [
  {
    icon: Compass,
    title: "Discover Amazing Destinations",
    text: "Explore sacred cities, mountains & scenic stays across India.",
  },
  {
    icon: Wallet,
    title: "Easy & Smart Booking",
    text: "Compare hotels, rooms, tents & dharamshalas in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure Experience",
    text: "Reliable booking experience with verified stay options.",
  },
  {
    icon: Headphones,
    title: "Hassle-Free Travel Support",
    text: "Quick assistance whenever you need help planning your stay.",
  },
];

/* =========================================
   LOGIN COMPONENT
========================================= */

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [login, { isLoading: emailLoading }] = useLoginMutation();
  const [loginExternal, { isLoading: googleLoading }] =
    useLoginExternalMutation();

  const isLoading = emailLoading || googleLoading;

  /* =========================================
     SUCCESSFUL LOGIN
  ========================================= */

  const handleSuccessfulLogin = async (result) => {
    if (!result?.accessToken || !result?.user) {
      setError("Invalid login response received from server.");
      return;
    }

    const user = result.user;
    const roles = (
      Array.isArray(user.roles) ? user.roles : user.role ? [user.role] : []
    ).map((role) => String(role).toLowerCase());

    dispatch(
      setCredentials({
        user: result.user,
        token: result.accessToken,
      })
    );

    setError("");
    setSuccess("You are being redirected to your dashboard.");

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (roles.includes("superadmin") || roles.includes("admin")) {
      navigate("/admin", { replace: true });
    } else if (
      roles.includes("propertyowner") ||
      roles.includes("vendor")
    ) {
      navigate("/vendor/dashboard", { replace: true });
    } else if (roles.includes("teacher") || roles.includes("trainer")) {
      navigate("/teacher", { replace: true });
    } else if (roles.includes("customer") || roles.includes("user")) {
      navigate("/customer/dashboard", { replace: true });
    } else {
      setError("Your account role is not recognized. Please contact support.");
    }
  };

  /* =========================================
     EMAIL LOGIN
  ========================================= */

  const handleEmailLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const DEMO_VENDOR = {
      email: "vendor@raahitrip.com",
      password: "Vendor@123",
    };

    if (
      normalizedEmail === DEMO_VENDOR.email &&
      password === DEMO_VENDOR.password
    ) {
      dispatch(
        setCredentials({
          user: {
            id: "demo-vendor-001",
            name: "Hotel Partner",
            email: DEMO_VENDOR.email,
            role: "Vendor",
            roles: ["Vendor"],
          },
          token: "demo-vendor-access-token",
        })
      );

      setSuccess("Welcome back, Hotel Partner!");

      await new Promise((resolve) => setTimeout(resolve, 800));

      navigate("/vendor/dashboard");
      return;
    }

    const DEMO_CUSTOMER = {
      email: "customer@raahitrip.com",
      password: "Customer@123",
    };

    if (
      normalizedEmail === DEMO_CUSTOMER.email &&
      password === DEMO_CUSTOMER.password
    ) {
      dispatch(
        setCredentials({
          user: {
            id: "demo-customer-001",
            name: "Rahul Sharma",
            firstName: "Rahul",
            lastName: "Sharma",
            email: DEMO_CUSTOMER.email,
            role: "Customer",
            roles: ["Customer"],
          },
          token: "demo-customer-access-token",
        })
      );

      setSuccess("Welcome back! Opening your dashboard...");

      await new Promise((resolve) => setTimeout(resolve, 800));

      navigate("/customer/dashboard");
      return;
    }

    try {
      const result = await login({
        email: normalizedEmail,
        password,
      }).unwrap();

      await handleSuccessfulLogin(result);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  /* =========================================
     GOOGLE LOGIN
  ========================================= */

  const handleGoogleSuccess = async (response) => {
    setError("");
    setSuccess("");

    if (!response?.credential) {
      setError("Google authentication failed. Please try again.");
      return;
    }

    try {
      const result = await loginExternal({
        provider: 1,
        token: response.credential,
        accountType: 1,
      }).unwrap();

      await handleSuccessfulLogin(result);
    } catch (err) {
      if (isRegistrationRequired(err)) {
        navigate("/register", {
          state: {
            provider: 1,
            googleToken: response.credential,
            accountType: 1,
            registrationType: "customer",
          },
        });
        return;
      }

      setError(getErrorMessage(err));
    }
  };

  /* =========================================
     LOGIN UI
  ========================================= */

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f7fc]">
      <Navbar />
      <main className="raahi-auth-page flex flex-1 w-full items-center justify-center overflow-x-clip px-3 pb-12 pt-[116px] font-[Poppins] sm:px-5 sm:pb-14 sm:pt-[124px] lg:px-8">
      {/* Soft brand glows */}
      <div className="pointer-events-none fixed -left-28 -top-28 h-80 w-80 rounded-full bg-[#ff922d]/15 blur-[100px]" />
      <div className="pointer-events-none fixed -bottom-28 -right-28 h-96 w-96 rounded-full bg-[#073b82]/12 blur-[110px]" />

      {/* Main Split Card */}
      <section className="raahi-auth-shell relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 overflow-hidden rounded-[24px] bg-white sm:rounded-[28px] lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr]">
        {/* ================= LEFT SIDE: FORM ================= */}
        <div className="flex flex-col justify-between bg-white px-5 py-5 sm:px-8 sm:py-7 lg:px-10 xl:px-12">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/"
              className="group inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#073b82] transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#ff5f18]"
            >
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              Back to Home
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-[#ff5f18]">
              <ShieldCheck size={14} />
              Secure Login
            </span>
          </div>

          {/* Form Body */}
          <div className="raahi-auth-form-inner mx-auto my-6 w-full max-w-[440px]">
            {/* Brand Logo */}
            <Link to="/" className="mb-4 inline-flex items-center">
              <img
                src="/RaahiTrip_Full_logo.png"
                alt="RaahiTrip"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            {/* Heading */}
            <div className="mb-5">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#073b82] sm:text-[32px]">
                Welcome Back<span className="text-[#ff5f18]">.</span>
              </h1>
              <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-sm">
                Sign in to manage your bookings and continue your journey with
                RaahiTrip.
              </p>
            </div>

            {/* Alerts */}
            {error && (
              <div
                role="alert"
                className="raahi-auth-alert mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div
                role="status"
                className="raahi-auth-alert mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"
              >
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold">Login Successful!</p>
                  <p className="mt-0.5">{success}</p>
                </div>
              </div>
            )}

            {/* Email + Password Form */}
            <form onSubmit={handleEmailLogin} className="raahi-auth-step space-y-3.5">
              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-1.5 block text-xs font-bold text-[#073b82]"
                >
                  Email Address
                </label>
                <div className="group relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#ff5f18]"
                  />
                  <input
                    id="signin-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    disabled={isLoading || !!success}
                    className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-4 text-sm text-[#073b82] outline-none transition placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="text-xs font-bold text-[#073b82]"
                  >
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-bold text-[#ff5f18] transition hover:text-[#073b82] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="group relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#ff5f18]"
                  />
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={isLoading || !!success}
                    className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-11 text-sm text-[#073b82] outline-none transition placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#ff5f18]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <label
                  htmlFor="remember"
                  className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-500"
                >
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#ff5f18]"
                  />
                  Remember me
                </label>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Sparkles size={13} className="text-[#ff922d]" />
                  Safe & Encrypted
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoading || !!success}
                className="btn-shine group flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,95,24,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-10px_rgba(255,95,24,0.55)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {emailLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Verifying Details...
                  </>
                ) : success ? (
                  <>
                    <CheckCircle2 size={18} />
                    Login Successful
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Or continue with
              </span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Google Login */}
            <div
              className={`flex min-h-[46px] w-full items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white px-3 shadow-xs transition ${
                isLoading
                  ? "pointer-events-none opacity-60"
                  : "hover:border-orange-300 hover:bg-orange-50/30"
              }`}
            >
              {googleLoading ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#073b82]">
                  <LoaderCircle
                    size={18}
                    className="animate-spin text-[#ff5f18]"
                  />
                  Connecting with Google...
                </div>
              ) : (
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    setError("Google authentication failed. Please try again.")
                  }
                  theme="outline"
                  size="large"
                  text="continue_with"
                  shape="pill"
                  width="320"
                  useOneTap={false}
                  logo_alignment="center"
                />
              )}
            </div>

            {/* Register CTA */}
            <div className="mt-5 border-t border-slate-100 pt-4 text-center">
              <p className="text-xs text-slate-500 sm:text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="font-extrabold text-[#ff5f18] transition hover:text-[#073b82] hover:underline"
                >
                  Create Account
                </Link>
              </p>
              <p className="mt-1.5 text-[11px] text-slate-400">
                Hotel owner?{" "}
                <Link
                  to="/vendor/register"
                  className="font-bold text-[#073b82] transition hover:text-[#ff5f18] hover:underline"
                >
                  Register as Partner
                </Link>
              </p>
            </div>
          </div>

          {/* Left Footer */}
          <p className="text-center text-[10px] font-medium text-slate-400 sm:text-[11px]">
            © {new Date().getFullYear()} RaahiTrip. All rights reserved.
          </p>
        </div>

        {/* ================= RIGHT SIDE: BRAND PANEL ================= */}
        <aside className="raahi-auth-visual relative hidden flex-col justify-between overflow-hidden p-8 text-white lg:flex xl:p-10">
          {/* Scenic background image with brand navy overlay */}
          <img
            src="/navbanner.jpeg"
            alt=""
            aria-hidden="true"
            className="raahi-auth-visual-img pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#073b82]/95 via-[#05295d]/90 to-[#031d42]/95" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff922d]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />

          {/* Top badge */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-orange-200 backdrop-blur-md">
              <Sparkles size={13} className="text-[#ffad2d]" />
              HARIDWAR KUMBH 2027
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff922d] to-[#ff5f18] shadow-lg shadow-orange-500/30">
              <Plane size={20} className="-rotate-12" />
            </span>
          </div>

          {/* Middle content */}
          <div className="relative z-10 my-6">
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight xl:text-[40px]">
              Travel More.
              <br />
              Discover <span className="text-[#ffad2d]">Better.</span>
            </h2>
            <p className="mt-3 max-w-sm text-xs leading-6 text-blue-100/80 xl:text-sm">
              Discover amazing destinations, comfortable stays, tents and
              dharamshalas with RaahiTrip.
            </p>

            <div className="mt-6 space-y-2.5">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.08] p-3 backdrop-blur-md transition duration-300 hover:border-[#ffad2d]/45 hover:bg-white/[0.13]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff922d] to-[#ff5f18] text-white shadow-md">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-white xl:text-sm">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-blue-100/70">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom tag */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-4 text-[11px] font-medium text-blue-100/70">
            <span>Travel • Stay • Explore</span>
            <span className="font-bold text-[#ffad2d]">RaahiTrip</span>
          </div>
        </aside>
      </section>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073b82]/25 px-5 py-6 backdrop-blur-md">
          <div className="animate-scale-in w-full max-w-[300px] rounded-[24px] border border-white bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#073b82] text-[#ffad2d]">
              <LoaderCircle size={30} className="animate-spin" />
            </div>

            <h3 className="text-lg font-extrabold text-[#073b82]">
              {googleLoading ? "Connecting to Google" : "Verifying Login"}
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              Please wait while we securely verify your account.
            </p>

            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="raahi-auth-progress h-full rounded-full bg-gradient-to-r from-[#073b82] via-[#0876dd] to-[#ff5f18]" />
            </div>
          </div>
        </div>
      )}
    </main>
      <Footer />
    </div>
  );
};

export default Login;
