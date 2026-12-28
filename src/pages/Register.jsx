import { GoogleLogin } from "@react-oauth/google";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  useCompleteRegistrationMutation,
  useStartEmailRegistrationMutation,
  useStartExternalRegistrationMutation,
  useVerifyOtpMutation,
} from "../features/auth/authApi";
import { setCredentials } from "../features/auth/authSlice";
import "./style/auth-animations.css";

const REGISTER_PERKS = [
  {
    icon: MapPin,
    title: "Curated Stays Across India",
    text: "Book hotels, rooms, tents & dharamshalas effortlessly.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Account Security",
    text: "Quick email OTP or Google sign-in keeps your account safe.",
  },
  {
    icon: Headphones,
    title: "Dedicated Travel Support",
    text: "Get help with stays, Kumbh 2027 bookings & trip planning.",
  },
];

const Register = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [otp, setOtp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [regToken, setRegToken] = useState("");

  const [socialRegistration, setSocialRegistration] = useState(false);

  const [socialForm, setSocialForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    acceptTerms: false,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [startEmail, { isLoading: isSendingOtp }] =
    useStartEmailRegistrationMutation();

  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();

  const [completeRegistration, { isLoading: isCompleting }] =
    useCompleteRegistrationMutation();

  const [startExternalRegistration, { isLoading: isGoogleRegistering }] =
    useStartExternalRegistrationMutation();

  const isBusy =
    isSendingOtp || isVerifying || isCompleting || isGoogleRegistering;

  // COMMON INPUT HANDLERS

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrorMsg("");
  };

  const handleSocialChange = (e) => {
    const { name, value, checked, type } = e.target;
    setSocialForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrorMsg("");
  };

  // GOOGLE REGISTRATION - STEP 1

  const handleGoogleRegister = async (credentialResponse) => {
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (!credentialResponse?.credential) {
        throw new Error("Google authentication token not received.");
      }

      const result = await startExternalRegistration({
        provider: 1,
        token: credentialResponse.credential,
      }).unwrap();

      if (!result?.registrationToken) {
        throw new Error("Registration token was not received from server.");
      }

      setRegToken(result.registrationToken);

      setSocialForm({
        firstName: result.firstName || "",
        lastName: result.lastName || "",
        email: result.email || "",
        acceptTerms: false,
      });

      setSocialRegistration(true);
      setSuccessMsg(
        "Google verified successfully! Please complete your profile."
      );
    } catch (error) {
      console.error("Google Registration Error:", error);

      const message =
        error?.data?.detail ||
        error?.data?.message ||
        error?.data?.title ||
        error?.message ||
        "Google registration failed.";

      if (error?.status === 409) {
        setErrorMsg(
          "This Google account is already registered. Please login instead."
        );
      } else {
        setErrorMsg(message);
      }
    }
  };

  // GOOGLE REGISTRATION - STEP 2

  const handleCompleteGoogleRegistration = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!socialForm.firstName.trim()) {
      return setErrorMsg("Please enter your first name.");
    }

    if (!socialForm.lastName.trim()) {
      return setErrorMsg("Please enter your last name.");
    }

    if (!socialForm.acceptTerms) {
      return setErrorMsg("Please accept the Terms and Privacy Policy.");
    }

    try {
      const payload = {
        registrationToken: regToken,
        firstName: socialForm.firstName.trim(),
        lastName: socialForm.lastName.trim(),
        acceptTerms: true,
      };

      const result = await completeRegistration(payload).unwrap();

      if (!result?.accessToken || !result?.user) {
        throw new Error(
          "Registration succeeded but authentication response is incomplete."
        );
      }

      dispatch(
        setCredentials({
          user: result.user,
          token: result.accessToken,
        })
      );

      setSuccessMsg("Google account created successfully!");
      navigate("/customer/dashboard", { replace: true });
    } catch (error) {
      console.error("Google Complete Registration Error:", error);

      setErrorMsg(
        error?.data?.detail ||
          error?.data?.message ||
          error?.data?.title ||
          error?.message ||
          "Google registration could not be completed."
      );
    }
  };

  // EMAIL REGISTRATION - STEP 1

  const handleSendOtp = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      return setErrorMsg("Please enter a valid email address.");
    }

    try {
      await startEmail({
        email: formData.email,
      }).unwrap();

      setStep(2);
      setSuccessMsg("OTP sent to your email! Please check your inbox.");
    } catch (err) {
      setErrorMsg(
        err?.data?.detail || err?.data?.title || "Failed to send OTP."
      );
    }
  };

  // EMAIL REGISTRATION - STEP 2

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (otp.length < 4) {
      return setErrorMsg("Please enter a valid OTP.");
    }

    try {
      const res = await verifyOtp({
        email: formData.email,
        otp,
      }).unwrap();

      if (res.registrationToken) {
        setRegToken(res.registrationToken);
        localStorage.setItem("regToken", res.registrationToken);
      }

      setStep(3);
      setSuccessMsg("Email verified! Please set your password.");
    } catch (err) {
      setErrorMsg(
        err?.data?.detail || err?.data?.title || "Invalid OTP. Please check."
      );
    }
  };

  // EMAIL REGISTRATION - STEP 3

  const handleComplete = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (formData.password.length < 8) {
      return setErrorMsg("Password must be at least 8 characters.");
    }

    if (formData.password !== formData.confirmPassword) {
      return setErrorMsg("Passwords do not match.");
    }

    let emailPrefix = formData.email.split("@")[0];
    emailPrefix = emailPrefix.replace(/[^a-zA-Z.\- ]/g, "");

    if (!emailPrefix || emailPrefix.trim() === "") {
      emailPrefix = "user.account";
    }

    const nameParts = emailPrefix.split(/[._-]/).filter(Boolean);

    let autoFirstName = nameParts[0] || "User";
    let autoLastName =
      nameParts.length > 1 ? nameParts.slice(1).join(" ") : "Account";

    autoFirstName = (
      autoFirstName.charAt(0).toUpperCase() +
      autoFirstName.slice(1).toLowerCase()
    ).substring(0, 50);

    autoLastName = (
      autoLastName.charAt(0).toUpperCase() +
      autoLastName.slice(1).toLowerCase()
    ).substring(0, 50);

    const payload = {
      registrationToken: regToken || localStorage.getItem("regToken"),
      firstName: autoFirstName,
      lastName: autoLastName,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      acceptTerms: true,
      phoneNumber: null,
      dateOfBirth: null,
      gender: null,
    };

    try {
      await completeRegistration(payload).unwrap();

      localStorage.removeItem("regToken");
      alert("Account created successfully! Please login.");
      navigate("/login");
    } catch (err) {
      console.error("Complete Registration Error:", err);

      setErrorMsg(
        err?.data?.detail ||
          err?.data?.title ||
          "Registration failed. Please check your details."
      );
    }
  };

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

            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold text-[#073b82]">
              <ShieldCheck size={14} className="text-[#ff5f18]" />
              Secure Sign Up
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
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff5f18]">
                <Sparkles size={12} />
                Your next journey starts here
              </span>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#073b82] sm:text-[32px]">
                {socialRegistration
                  ? "Complete your profile"
                  : step === 1
                  ? "Create your account"
                  : step === 2
                  ? "Verify your email"
                  : "Set your password"}
                <span className="text-[#ff5f18]">.</span>
              </h1>

              <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-sm">
                {socialRegistration
                  ? "Your Google account is verified. Finish setting up your profile."
                  : step === 1
                  ? "Join RaahiTrip to discover stays, hotels and memorable trips."
                  : step === 2
                  ? "Enter the verification code sent to your inbox."
                  : "Create a strong password to protect your account."}
              </p>
            </div>

            {/* Step Progress Indicator */}
            {!socialRegistration && (
              <div className="mb-5 flex items-center gap-2">
                {[
                  { n: 1, label: "Email" },
                  { n: 2, label: "Verify" },
                  { n: 3, label: "Password" },
                ].map((item, idx) => (
                  <div
                    key={item.n}
                    className={`flex items-center gap-2 ${
                      idx < 2 ? "flex-1" : ""
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${
                        step > item.n
                          ? "bg-emerald-500 text-white"
                          : step === item.n
                          ? "bg-gradient-to-r from-[#ff922d] to-[#ff5f18] text-white shadow-sm shadow-orange-500/30"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {step > item.n ? <CheckCircle2 size={15} /> : item.n}
                    </div>
                    <span
                      className={`hidden text-[11px] font-bold sm:block ${
                        step >= item.n ? "text-[#073b82]" : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                    {idx < 2 && (
                      <span
                        className={`h-[2px] flex-1 rounded-full ${
                          step > item.n ? "bg-emerald-400" : "bg-slate-200"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Alerts */}
            {errorMsg && (
              <div
                role="alert"
                className="raahi-auth-alert mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="raahi-auth-alert mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* GOOGLE REGISTRATION FORM */}
            {socialRegistration && (
              <form
                onSubmit={handleCompleteGoogleRegistration}
                className="raahi-auth-step space-y-3.5"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                    Google Account
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      value={socialForm.email}
                      disabled
                      className="h-[46px] w-full rounded-xl border border-slate-200 bg-slate-100 pl-11 pr-4 text-sm text-slate-500"
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                      First Name
                    </label>
                    <div className="group relative">
                      <UserRound
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                      />
                      <input
                        type="text"
                        name="firstName"
                        value={socialForm.firstName}
                        onChange={handleSocialChange}
                        placeholder="First name"
                        required
                        maxLength={100}
                        className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-3 text-sm text-[#073b82] outline-none transition focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                      Last Name
                    </label>
                    <div className="group relative">
                      <UserRound
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                      />
                      <input
                        type="text"
                        name="lastName"
                        value={socialForm.lastName}
                        onChange={handleSocialChange}
                        placeholder="Last name"
                        required
                        maxLength={100}
                        className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-3 text-sm text-[#073b82] outline-none transition focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-slate-500">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={socialForm.acceptTerms}
                    onChange={handleSocialChange}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#ff5f18]"
                  />
                  <span>
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="font-bold text-[#ff5f18] hover:underline"
                    >
                      Terms
                    </Link>{" "}
                    and{" "}
                    <a
                      href="#privacy"
                      className="font-bold text-[#ff5f18] hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isCompleting}
                  className="btn-shine group flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,95,24,0.45)] transition hover:-translate-y-0.5 disabled:opacity-65"
                >
                  {isCompleting ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Complete Registration
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSocialRegistration(false);
                    setRegToken("");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="w-full py-1.5 text-xs font-bold text-slate-500 transition hover:text-[#ff5f18]"
                >
                  ← Back to sign up options
                </button>
              </form>
            )}

            {!socialRegistration && (
              <>
                {/* STEP 1: EMAIL */}
                {step === 1 && (
                  <form
                    onSubmit={handleSendOtp}
                    className="raahi-auth-step space-y-4"
                  >
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                        Email Address
                      </label>
                      <div className="group relative">
                        <Mail
                          size={18}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                        />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          autoComplete="email"
                          required
                          className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-4 text-sm text-[#073b82] outline-none transition placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        We&apos;ll send a one-time verification code to this
                        address.
                      </p>
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-500">
                      <input
                        type="checkbox"
                        defaultChecked
                        required
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#ff5f18]"
                      />
                      <span>
                        I agree to RaahiTrip&apos;s{" "}
                        <Link
                          to="/terms"
                          className="font-bold text-[#ff5f18] hover:underline"
                        >
                          Terms
                        </Link>{" "}
                        and{" "}
                        <a
                          href="#privacy"
                          className="font-bold text-[#ff5f18] hover:underline"
                        >
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSendingOtp}
                      className="btn-shine group flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,95,24,0.45)] transition hover:-translate-y-0.5 disabled:opacity-65"
                    >
                      {isSendingOtp ? (
                        <>
                          <LoaderCircle size={18} className="animate-spin" />
                          Sending OTP...
                        </>
                      ) : (
                        <>
                          Continue with Email
                          <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* STEP 2: VERIFY OTP */}
                {step === 2 && (
                  <form
                    onSubmit={handleVerifyOtp}
                    className="raahi-auth-step space-y-4"
                  >
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                        Sent To
                      </label>
                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="email"
                          value={formData.email}
                          disabled
                          className="h-[46px] w-full rounded-xl border border-slate-200 bg-slate-100 pl-11 pr-4 text-sm text-slate-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                        Verification Code
                      </label>
                      <div className="group relative">
                        <KeyRound
                          size={18}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          value={otp}
                          onChange={(e) =>
                            setOtp(
                              e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                          }
                          placeholder="Enter 6-digit code"
                          maxLength={6}
                          required
                          autoFocus
                          className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-4 text-sm font-bold tracking-[0.28em] text-[#073b82] outline-none transition placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isVerifying}
                      className="btn-shine group flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,95,24,0.45)] transition hover:-translate-y-0.5 disabled:opacity-65"
                    >
                      {isVerifying ? (
                        <>
                          <LoaderCircle size={18} className="animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Verify Email
                          <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setOtp("");
                        setSuccessMsg("");
                        setErrorMsg("");
                      }}
                      className="w-full py-1.5 text-xs font-bold text-slate-500 transition hover:text-[#ff5f18]"
                    >
                      ← Change email / resend code
                    </button>
                  </form>
                )}

                {/* STEP 3: PASSWORD */}
                {step === 3 && (
                  <form
                    onSubmit={handleComplete}
                    className="raahi-auth-step space-y-4"
                  >
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                        Create Password
                      </label>
                      <div className="group relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                        />
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="At least 8 characters"
                          required
                          minLength={8}
                          className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-11 text-sm text-[#073b82] outline-none transition placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#ff5f18]"
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#073b82]">
                        Confirm Password
                      </label>
                      <div className="group relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#ff5f18]"
                        />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Re-enter your password"
                          required
                          minLength={8}
                          className="h-[46px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-11 pr-11 text-sm text-[#073b82] outline-none transition placeholder:text-slate-400 focus:border-[#ff5f18] focus:bg-white focus:ring-4 focus:ring-orange-500/12"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          aria-label={
                            showConfirmPassword
                              ? "Hide confirm password"
                              : "Show confirm password"
                          }
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#ff5f18]"
                        >
                          {showConfirmPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isCompleting}
                      className="btn-shine group flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,95,24,0.45)] transition hover:-translate-y-0.5 disabled:opacity-65"
                    >
                      {isCompleting ? (
                        <>
                          <LoaderCircle size={18} className="animate-spin" />
                          Creating account...
                        </>
                      ) : (
                        <>
                          Complete Registration
                          <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* SOCIAL REGISTRATION */}
                {step === 1 && (
                  <>
                    <div className="my-4 flex items-center gap-3">
                      <span className="h-px flex-1 bg-slate-200" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Or sign up with
                      </span>
                      <span className="h-px flex-1 bg-slate-200" />
                    </div>

                    <div
                      className={`flex min-h-[46px] w-full items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white px-3 shadow-xs transition ${
                        isBusy
                          ? "pointer-events-none opacity-60"
                          : "hover:border-orange-300 hover:bg-orange-50/30"
                      }`}
                    >
                      {isGoogleRegistering ? (
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#073b82]">
                          <LoaderCircle
                            size={18}
                            className="animate-spin text-[#ff5f18]"
                          />
                          Verifying Google account...
                        </div>
                      ) : (
                        <GoogleLogin
                          onSuccess={handleGoogleRegister}
                          onError={() =>
                            setErrorMsg(
                              "Google authentication failed. Please try again."
                            )
                          }
                          theme="outline"
                          size="large"
                          text="signup_with"
                          shape="pill"
                          width="320"
                          useOneTap={false}
                          logo_alignment="center"
                        />
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {/* Login Link */}
            <div className="mt-5 border-t border-slate-100 pt-4 text-center">
              <p className="text-xs text-slate-500 sm:text-sm">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-extrabold text-[#ff5f18] transition hover:text-[#073b82] hover:underline"
                >
                  Sign In
                </Link>
              </p>
              <p className="mt-1.5 text-[11px] text-slate-400">
                Own a hotel or stay?{" "}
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
          <img
            src="/haridwar_ganga_ghat_view.jpg"
            alt=""
            aria-hidden="true"
            className="raahi-auth-visual-img pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#073b82]/94 via-[#05295d]/90 to-[#031d42]/95" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff922d]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />

          {/* Top badge */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-orange-200 backdrop-blur-md">
              <Sparkles size={13} className="text-[#ffad2d]" />
              JOIN RAAHITRIP
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff922d] to-[#ff5f18] shadow-lg shadow-orange-500/30">
              <Plane size={20} className="-rotate-12" />
            </span>
          </div>

          {/* Middle content */}
          <div className="relative z-10 my-6">
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight xl:text-[40px]">
              Your Journey.
              <br />
              Made <span className="text-[#ffad2d]">Simple.</span>
            </h2>
            <p className="mt-3 max-w-sm text-xs leading-6 text-blue-100/80 xl:text-sm">
              Create your free account to explore stays across Haridwar,
              Rishikesh, Ayodhya, Manali and more.
            </p>

            <div className="mt-6 space-y-3">
              {REGISTER_PERKS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.08] p-3.5 backdrop-blur-md transition duration-300 hover:border-[#ffad2d]/45 hover:bg-white/[0.13]"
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
    </main>
      <Footer />
    </div>
  );
};

export default Register;
