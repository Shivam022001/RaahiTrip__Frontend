
import { GoogleLogin } from "@react-oauth/google";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Store,
} from "lucide-react";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
  useCompletePropertyOwnerMutation,
  useStartEmailRegistrationMutation,
  useStartExternalRegistrationMutation,
  useVerifyOtpMutation,
} from "../features/auth/authApi";

import { setCredentials } from "../features/auth/authSlice";

const BUSINESS_TYPES = [
  { label: "Hotel", value: 1 },
  { label: "Resort", value: 2 },
  { label: "Guest House", value: 3 },
  { label: "Homestay", value: 4 },
  { label: "Dharamshala", value: 5 },
  { label: "Tent / Camping", value: 6 },
  { label: "Hostel", value: 7 },
  { label: "Villa", value: 8 },
  { label: "Apartment", value: 9 },
  { label: "Lodge", value: 10 },
  { label: "Other", value: 99 },
];

export default function VendorRegister() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // =====================================
  // FORM STATES
  // =====================================

  const [step, setStep] = useState(1);
  const [method, setMethod] = useState("email");
  const [registrationToken, setRegistrationToken] = useState("");

  const [form, setForm] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
    vendorName: "",
    businessType: "",
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================
  // API MUTATIONS
  // =====================================

  const [startEmail, { isLoading: sendingOtp }] =
    useStartEmailRegistrationMutation();

  const [verifyOtp, { isLoading: verifyingOtp }] =
    useVerifyOtpMutation();

  const [startExternalRegistration, { isLoading: googleLoading }] =
    useStartExternalRegistrationMutation();

  const [completePropertyOwner, { isLoading: completing }] =
    useCompletePropertyOwnerMutation();

  const loading =
    sendingOtp ||
    verifyingOtp ||
    googleLoading ||
    completing;

  // =====================================
  // FORM UPDATE
  // =====================================

  const updateForm = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  // =====================================
  // API ERROR MESSAGE
  // =====================================

  const getError = (err) =>
    err?.data?.detail ||
    err?.data?.message ||
    err?.data?.title ||
    err?.error ||
    err?.message ||
    "Something went wrong. Please try again.";

  // =====================================
  // STEP 1: SEND EMAIL OTP
  // =====================================

  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await startEmail({
        email: form.email.trim().toLowerCase(),
      }).unwrap();

      setStep(2);
      setSuccess("OTP sent successfully. Please check your email.");
    } catch (err) {
      setError(getError(err));
    }
  };

  // =====================================
  // STEP 2: VERIFY EMAIL OTP
  // =====================================

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      const result = await verifyOtp({
        email: form.email.trim().toLowerCase(),
        otp: form.otp.trim(),
      }).unwrap();

      if (!result?.registrationToken) {
        throw new Error("Registration token was not received.");
      }

      setRegistrationToken(result.registrationToken);
      setStep(3);
      setSuccess("Email verified successfully.");
    } catch (err) {
      setError(getError(err));
    }
  };

  // =====================================
  // GOOGLE REGISTRATION
  // =====================================

  const handleGoogleRegister = async (googleResponse) => {
    setError("");
    setSuccess("");

    try {
      if (!googleResponse?.credential) {
        throw new Error("Google authentication token not received.");
      }

      const result = await startExternalRegistration({
        provider: 1,
        token: googleResponse.credential,
      }).unwrap();

      if (!result?.registrationToken) {
        throw new Error(
          "Registration token not received from server."
        );
      }

      setRegistrationToken(result.registrationToken);
      setMethod("google");

      setForm((prev) => ({
        ...prev,
        email: result.email || prev.email,
      }));

      setStep(3);
      setSuccess("Google verified. Complete your business details.");
    } catch (err) {
      setError(getError(err));
    }
  };

  // =====================================
  // FINAL VENDOR REGISTRATION
  // API: POST /Auth/register/property-owner/complete
  // =====================================

 const handleCompleteRegistration = async (e) => {
  e.preventDefault();

  setError("");
  setSuccess("");

  if (!registrationToken) {
    setError("Registration session expired. Please register again.");
    return;
  }

  if (!form.vendorName.trim()) {
    setError("Please enter your vendor / business name.");
    return;
  }

  if (!form.businessType) {
    setError("Please select your business type.");
    return;
  }

  if (!form.acceptTerms) {
    setError("Please accept Terms & Conditions.");
    return;
  }

  if (method === "email") {
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }
  }

  try {
    const payload = {
      registrationToken,
      vendorName: form.vendorName.trim(),
      businesType: Number(form.businessType),
      acceptTerms: form.acceptTerms,

      ...(method === "email"
        ? {
            password: form.password,
            confirmPassword: form.confirmPassword,
          }
        : {}),
    };

    const result = await completePropertyOwner(payload).unwrap();

    if (!result?.accessToken || !result?.user) {
      throw new Error(
        "Registration completed, but login credentials were not returned."
      );
    }

    // Save authentication
    dispatch(
      setCredentials({
        user: result.user,
        token: result.accessToken,
      })
    );

    setRegistrationToken("");

    setSuccess(
      "Vendor account created successfully! Redirecting to dashboard..."
    );

    await new Promise((resolve) => setTimeout(resolve, 800));

    // Direct Vendor Dashboard
    navigate("/vendor/dashboard", { replace: true });

  } catch (err) {
    setError(getError(err));
  }
};

  // =====================================
  // BACK BUTTON
  // =====================================

  const goBack = () => {
    setError("");
    setSuccess("");

    if (method === "google") {
      setMethod("email");
      setStep(1);
      setRegistrationToken("");
      return;
    }

    setStep((current) => Math.max(1, current - 1));
  };

  // =====================================
  // UI
  // =====================================

  return (
    <main className="min-h-screen bg-[#F4F7FC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[760px] max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_25px_80px_-30px_rgba(6,31,72,0.25)] lg:grid-cols-2">

        {/* LEFT: REGISTRATION FORM */}

        <section className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-14">

          {/* LOGO */}

          <Link to="/" className="mb-8 inline-flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#061F48] text-[#FD8502]">
              <Compass size={24} />
            </span>

            <span className="text-2xl font-extrabold tracking-tight text-[#061F48]">
              Raahi<span className="text-[#FD8502]">Trip</span>
            </span>
          </Link>

          {/* HEADING */}

          <div className="mb-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-[#D96C00]">
              <Store size={14} />
              PARTNER REGISTRATION
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#061F48] sm:text-4xl">
              Grow your business
              <span className="text-[#FD8502]">.</span>
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#8793A7]">
              Register your property with RaahiTrip and reach more travellers.
            </p>
          </div>

          {/* PROGRESS */}

          {method === "email" && (
            <div className="mb-7 flex items-center gap-2">
              {["Email", "OTP", "Details"].map((label, index) => {
                const number = index + 1;
                const active = step >= number;

                return (
                  <div key={label} className="flex flex-1 items-center gap-2">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        active
                          ? "bg-[#061F48] text-white"
                          : "bg-[#EDF1F7] text-[#9AA6B8]"
                      }`}
                    >
                      {step > number ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        number
                      )}
                    </div>

                    <span
                      className={`hidden text-xs font-bold sm:block ${
                        active ? "text-[#061F48]" : "text-[#9AA6B8]"
                      }`}
                    >
                      {label}
                    </span>

                    {index !== 2 && (
                      <div
                        className={`h-px flex-1 ${
                          step > number
                            ? "bg-[#FD8502]"
                            : "bg-[#E7EBF1]"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* SUCCESS */}

          {success && (
            <div className="mb-4 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {success}
            </div>
          )}

          {/* STEP 1: EMAIL */}

          {step === 1 && method === "email" && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-[#243C60]">
                  Business Email Address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
                    size={19}
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateForm}
                    placeholder="business@example.com"
                    autoComplete="email"
                    required
                    className="h-14 w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] pl-12 pr-4 text-sm outline-none transition focus:border-[#FD8502] focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#FD8502] font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-[#E87500] disabled:opacity-60"
              >
                {sendingOtp ? "Sending OTP..." : "Continue with Email"}
                <ArrowRight size={19} />
              </button>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-[#E8ECF2]" />
                <span className="text-xs font-semibold text-[#9AA6B8]">
                  OR
                </span>
                <span className="h-px flex-1 bg-[#E8ECF2]" />
              </div>

              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleRegister}
                  onError={() =>
                    setError("Google authentication failed.")
                  }
                  text="continue_with"
                  theme="outline"
                  shape="rectangular"
                  size="large"
                  width="300"
                  useOneTap={false}
                />
              </div>
            </form>
          )}

          {/* STEP 2: OTP */}

          {step === 2 && method === "email" && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-[#243C60]">
                  Verification Code
                </label>

                <input
                  type="text"
                  name="otp"
                  value={form.otp}
                  onChange={updateForm}
                  placeholder="Enter email OTP"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  maxLength={8}
                  className="h-14 w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] px-4 text-center text-xl font-bold tracking-[0.35em] outline-none focus:border-[#FD8502] focus:ring-4 focus:ring-orange-100"
                />

                <p className="mt-2 text-xs text-[#8995A8]">
                  Verification code sent to {form.email}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#FD8502] font-bold text-white hover:bg-[#E87500] disabled:opacity-60"
              >
                {verifyingOtp ? "Verifying..." : "Verify & Continue"}
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={goBack}
                className="w-full text-sm font-bold text-[#64748B] hover:text-[#FD8502]"
              >
                ← Change Email
              </button>
            </form>
          )}

          {/* STEP 3: VENDOR DETAILS */}

          {step === 3 && (
            <form
              onSubmit={handleCompleteRegistration}
              className="space-y-4"
            >
              {/* PASSWORD: EMAIL ONLY */}

              {method === "email" && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#243C60]">
                      Create Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={updateForm}
                        placeholder="Minimum 8 characters"
                        minLength={8}
                        required
                        className="h-14 w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] py-4 pl-11 pr-12 text-sm outline-none focus:border-[#FD8502] focus:ring-4 focus:ring-orange-100"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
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
                    <label className="mb-2 block text-sm font-bold text-[#243C60]">
                      Confirm Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
                      />

                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={updateForm}
                        placeholder="Re-enter password"
                        required
                        className="h-14 w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] py-4 pl-11 pr-12 text-sm outline-none focus:border-[#FD8502] focus:ring-4 focus:ring-orange-100"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* VENDOR NAME */}

              <div>
                <label className="mb-2 block text-sm font-bold text-[#243C60]">
                  Vendor / Business Name
                </label>

                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
                  />

                  <input
                    type="text"
                    name="vendorName"
                    value={form.vendorName}
                    onChange={updateForm}
                    placeholder="Enter your business name"
                    maxLength={150}
                    required
                    className="h-14 w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] py-4 pl-11 pr-4 text-sm outline-none focus:border-[#FD8502] focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* BUSINESS TYPE */}

            
{/* BUSINESS TYPE */}

<div>
  <label className="mb-2 block text-sm font-bold text-[#243C60]">
    Business Type
  </label>

  <div className="relative">
    <Store
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA7BA]"
    />

    <select
      name="businessType"
      value={form.businessType}
      onChange={updateForm}
      required
      className="h-14 w-full appearance-none rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] px-11 text-sm text-[#243C60] outline-none focus:border-[#FD8502] focus:ring-4 focus:ring-orange-100"
    >
      <option value="">Select business type</option>

      {BUSINESS_TYPES.map((type) => (
        <option key={type.value} value={type.value}>
          {type.label}
        </option>
      ))}
    </select>
  </div>
</div>


              {/* TERMS */}

              <label className="flex cursor-pointer items-start gap-3 py-2 text-xs leading-5 text-[#718096]">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={form.acceptTerms}
                  onChange={updateForm}
                  className="mt-1 h-4 w-4 accent-[#FD8502]"
                />

                <span>
                  I agree to RaahiTrip's{" "}
                  <Link
                    to="/terms"
                    className="font-bold text-[#FD8502]"
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and Privacy Policy.
                </span>
              </label>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#FD8502] font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-[#E87500] disabled:opacity-60"
              >
                {completing
                  ? "Creating Vendor Account..."
                  : "Create Vendor Account"}

                <ArrowRight size={19} />
              </button>

              <button
                type="button"
                onClick={goBack}
                disabled={loading}
                className="w-full py-2 text-sm font-bold text-[#64748B] hover:text-[#FD8502]"
              >
                ← Back
              </button>
            </form>
          )}

          {/* LOGIN LINK */}

          <div className="mt-8 border-t border-[#EDF0F5] pt-5 text-center">
            <p className="text-sm text-[#8290A5]">
              Already have a vendor account?{" "}
              <Link
                to="/login"
                className="font-extrabold text-[#FD8502]"
              >
                Sign In
              </Link>
            </p>
          </div>

          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-[#9AA6B8]">
            <ShieldCheck size={15} className="text-emerald-600" />
            Secure registration powered by RaahiTrip
          </p>
        </section>

        {/* RIGHT: BRAND PANEL */}

        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#061F48] p-10 text-white lg:flex xl:p-14">

          <div className="absolute -right-32 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-20 -top-12 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-28 h-96 w-96 rounded-full bg-[#FD8502]/10 blur-3xl" />

          <div className="relative z-10 flex items-center gap-3">
            <Building2 className="text-[#FD8502]" size={26} />

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
              RaahiTrip Partners
            </span>
          </div>

          <div className="relative z-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#FD8502]">
              Your business. More possibilities.
            </p>

            <h2 className="max-w-lg text-5xl font-extrabold leading-tight xl:text-6xl">
              Turn your property into
              <span className="text-[#FD8502]"> opportunity.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-blue-100/70">
              Join RaahiTrip and showcase your hotel, resort, homestay,
              dharamshala or camping experience to travellers.
            </p>

            <div className="mt-10 space-y-5">
              {[
                [
                  "Reach More Travellers",
                  "Make your property discoverable.",
                ],
                [
                  "Manage Your Bookings",
                  "Keep your business organised.",
                ],
                [
                  "Grow With RaahiTrip",
                  "Build your online hospitality presence.",
                ],
              ].map(([title, description]) => (
                <div key={title} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FD8502] text-white">
                    <CheckCircle2 size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-blue-100/60">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-6 text-xs text-blue-100/50">
            © {new Date().getFullYear()} RaahiTrip. All rights reserved.
          </div>
        </section>
      </div>
    </main>
  );
}
