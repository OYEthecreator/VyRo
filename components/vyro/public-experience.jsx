"use client"
import { useState } from "react"
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Eye, EyeOff, MapPin, ShieldCheck, Sparkles, Crosshair } from "lucide-react"

const strengthLevels = ["Too short", "Getting there", "Strong", "Excellent"]

const globalData = [
  {
    country: "Nigeria",
    countryCode: "NG",
    states: [
      { name: "Lagos", timezone: "Africa/Lagos", currency: "NGN" },
      { name: "Abuja FCT", timezone: "Africa/Lagos", currency: "NGN" },
      { name: "Kano", timezone: "Africa/Lagos", currency: "NGN" },
      { name: "Rivers", timezone: "Africa/Lagos", currency: "NGN" }
    ]
  },
  {
    country: "United States",
    countryCode: "US",
    states: [
      { name: "California", timezone: "America/Los_Angeles", currency: "USD" },
      { name: "New York", timezone: "America/New_York", currency: "USD" },
      { name: "Texas", timezone: "America/Chicago", currency: "USD" },
      { name: "Florida", timezone: "America/New_York", currency: "USD" }
    ]
  },
  {
    country: "United Kingdom",
    countryCode: "GB",
    states: [
      { name: "England", timezone: "Europe/London", currency: "GBP" },
      { name: "Scotland", timezone: "Europe/London", currency: "GBP" },
      { name: "Wales", timezone: "Europe/London", currency: "GBP" }
    ]
  },
  {
    country: "Germany",
    countryCode: "DE",
    states: [
      { name: "Berlin", timezone: "Europe/Berlin", currency: "EUR" },
      { name: "Bavaria", timezone: "Europe/Berlin", currency: "EUR" }
    ]
  },
  {
    country: "Kenya",
    countryCode: "KE",
    states: [
      { name: "Nairobi", timezone: "Africa/Nairobi", currency: "KES" },
      { name: "Mombasa", timezone: "Africa/Nairobi", currency: "KES" }
    ]
  }
]

function EnterKeyGuard(event) {
  if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
}

export function PublicExperience({ onComplete, onToast }) {
  const [screen, setScreen] = useState("landing")
  const [role, setRole] = useState("user")
  const [authMode, setAuthMode] = useState("signup")
  const [identifier, setIdentifier] = useState("")
  const [fullName, setFullName] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const [manualLocation, setManualLocation] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState("Nigeria")
  const [selectedState, setSelectedState] = useState("Lagos")

  const strength = password.length < 8 ? 0 : password.length < 10 ? 1 : /[A-Z]/.test(password) && /\d/.test(password) ? 3 : 2

  const enterAuth = (mode = "signup", selectedRole = role) => {
    setRole(selectedRole)
    setAuthMode(mode)
    setError("")
    setScreen(mode === "forgot" ? "forgot" : "auth")
  }

  const submitAuth = (event) => {
    event.preventDefault()
    setError("")
    if (!identifier.trim()) {
      setError("Enter your email or phone number to continue.")
      return
    }
    if (authMode === "signup" && !fullName.trim()) {
      setError("Add your name so people know who they’re speaking with.")
      return
    }
    if (authMode === "signup" && password.length < 8) {
      setError("Choose a password with at least 8 characters.")
      return
    }
    if (!password) {
      setError("Enter a password to continue.")
      return
    }
    setScreen("verification")
  }

  const submitCode = (event) => {
    event.preventDefault()
    if (code.trim() !== "123456") {
      setError("That code didn’t match. For this demo, try 123456.")
      return
    }
    setError("")
    setScreen("location")
  }

  const complete = (selectedLocation = location) => {
    onComplete(role, selectedLocation)
  }

  const handleManualComplete = () => {
    const countryData = globalData.find(c => c.country === selectedCountry)
    const stateData = countryData.states.find(s => s.name === selectedState)

    complete({
      country: countryData.country,
      countryCode: countryData.countryCode,
      city: stateData.name,
      neighbourhood: stateData.name,
      timezone: stateData.timezone,
      currency: stateData.currency
    })
  }

  const handleAllowLocation = () => {
    if (!navigator.geolocation) {
      onToast("Geolocation is not supported by your browser.")
      setManualLocation(true)
      return
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        const countryData = globalData.find(c => c.country === selectedCountry)
        const stateData = countryData.states.find(s => s.name === selectedState)

        complete({
          country: countryData.country,
          countryCode: countryData.countryCode,
          city: stateData.name,
          neighbourhood: stateData.name,
          timezone: stateData.timezone,
          currency: stateData.currency
        })
      },
      () => {
        onToast("Location access denied. Please pick manually.")
        setManualLocation(true)
      }
    )
  }

  const handleSkip = () => {
    complete({
      country: "Nigeria",
      countryCode: "NG",
      city: "Lagos",
      neighbourhood: "Lagos",
      timezone: "Africa/Lagos",
      currency: "NGN"
    })
  }

  const goBack = () => {
    setError("")
    if (screen === "role") setScreen("landing")
    else if (screen === "auth" || screen === "forgot") setScreen("role")
    else if (screen === "verification") setScreen("auth")
    else if (screen === "location") setScreen("verification")
    else setScreen("landing")
  }

  if (screen === "landing") {
  return (
    <main className="public-shell public-landing">
      <header className="public-topbar"></header>

      <section className="landing-center">
        {/* BOLD OPAQUE LOGO BACKDROP — everything sits slightly over its top */}
        <div className="landing-logo-backdrop" aria-hidden="true">
          <img
            src="/vyro-logo.png"
            alt=""
            className="landing-logo-img"
          />
        </div>
        <p className="landing-overline">EVERY CITY. A WORLD OF ITS OWN.</p>

        <h1>
          <span>Vy</span>
          <span className="logo-verse">Ro</span>
          <span className="title-period">.</span>
        </h1>

        <p>
          Whatever you need.
          Wherever you are.
        </p>

        <button
          type="button"
          className="landing-cta"
          onClick={() => setScreen("role")}
        >
          Get started <ArrowRight size={16} />
        </button>
      </section>

      <footer className="landing-footer">
        <span>MADE FOR THE LIFE HAPPENING AROUND YOU</span>
        <span>
          01 <span className="footer-rule" /> 02
        </span>
      </footer>
    </main>
  )
}
  if (screen === "role") {
    return (
      <main className="public-shell public-onboarding-shell">
        <header className="public-topbar">
          <button type="button" className="public-back-link" onClick={goBack}>
            <ArrowLeft size={15} /> Back
          </button>
            
          <img
            src="/vyro-logo.png"
            alt=""
            className="landing-logo-img"
          />
          <button type="button" className="public-login-link" onClick={() => enterAuth("login")}>
            Already with us? <strong>Log in</strong>
          </button>
        </header>
        <section className="public-card-wrap">
          <div className="public-step-indicator">
            <span className="step-current">01</span>
          </div>
          <p className="eyebrow">FIRST, A QUICK INTRODUCTION</p>
          <h1>How will you use<br /> Vy<span className="logo-verse">Ro</span>?</h1>
          <p className="public-section-description">
            Pick where you’d like to begin. You can switch roles whenever you need to.
          </p>
          <div className="role-choice-grid">
            <button
              type="button"
              className={`role-choice ${role === "user" ? "role-choice-selected" : ""}`}
              onClick={() => setRole("user")}
              aria-pressed={role === "user"}
            >
              <span className="role-choice-icon"><Sparkles size={18} /></span>
              <span className="role-choice-number">01</span>
              <strong>Find what you need.</strong>
              <small>Get a clear next step, from a local expert to a good place nearby.</small>
              <span className="role-choice-check">{role === "user" && <Check size={13} />}</span>
            </button>
            <button
              type="button"
              className={`role-choice ${role === "provider" ? "role-choice-selected" : ""}`}
              onClick={() => setRole("provider")}
              aria-pressed={role === "provider"}
            >
              <span className="role-choice-icon"><ShieldCheck size={18} /></span>
              <span className="role-choice-number">02</span>
              <strong>Offer what you do.</strong>
              <small>Meet nearby customers and build a reputation through good work.</small>
              <span className="role-choice-check">{role === "provider" && <Check size={13} />}</span>
            </button>
          </div>
          <button
            type="button"
            className="primary-button public-continue"
            onClick={() => enterAuth("signup")}
          >
            Continue as {role === "user" ? "a user" : "a provider"} <ArrowRight size={15} />
          </button>
          <p className="public-terms">
            By continuing, you agree to VyRo’s{" "}
            <button type="button" onClick={() => onToast("Terms of service are included in the product design prototype.")}>Terms</button>{" "}
            and{" "}
            <button type="button" onClick={() => onToast("Our privacy notice will explain how account data is used.")}>Privacy Notice</button>.
          </p>
        </section>
      </main>
    )
  }

  if (screen === "auth") {
    const isLogin = authMode === "login"
    return (
      <main className="public-shell public-onboarding-shell">
        <header className="public-topbar">
          <button type="button" className="public-back-link" onClick={goBack}>
            <ArrowLeft size={15} /> Back
          </button>
          <span className="public-brand">
          </span>
          <span className="public-login-spacer" />
        </header>
        <section className="public-card-wrap auth-card-wrap">
          <p className="eyebrow">
            {role === "user" ? "A BETTER WAY TO GET THINGS DONE" : "GOOD WORK, MEET THE RIGHT PEOPLE"}
          </p>
          <h1>{isLogin ? "Welcome back." : "Create your account."}</h1>
          <p className="public-section-description">
            {isLogin
              ? "Pick up where you left off."
              : role === "user"
                ? "Start with a simple question. We’ll help you find what’s next."
                : "Put your capabilities and local reputation to work."}
          </p>
          <form className="public-auth-form" onSubmit={submitAuth} onKeyDown={EnterKeyGuard} noValidate>
            <div className="auth-role-note">
              <span className="auth-role-dot" />
              {role === "user" ? "Getting things done" : "Offering local services"}
              <button type="button" onClick={() => setScreen("role")}>Change</button>
            </div>
            {!isLogin && (
              <label htmlFor="signup-name">
                Full name or business name
                <input
                  id="signup-name"
                  autoComplete="name"
                  placeholder={role === "user" ? "e.g. Amara Okafor" : "e.g. Ade Plumbing Services"}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </label>
            )}
            <label htmlFor="signup-identifier">
              Email or phone number
              <input
                id="signup-identifier"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
              />
            </label>
            <label htmlFor="signup-password">
              Password
              <span className="password-input-wrap">
                <input
                  id="signup-password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  type={showPassword ? "text" : "password"}
                  placeholder={isLogin ? "Enter your password" : "At least 8 characters"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </span>
            </label>
            {!isLogin && (
              <div className="password-strength">
                <span>{strengthLevels[strength]}</span>
                <div className="strength-bars">
                  {[0, 1, 2, 3].map((index) => (
                    <span key={index} className={strength >= index ? "strength-bar-on" : ""} />
                  ))}
                </div>
              </div>
            )}
            {isLogin && (
              <button type="button" className="forgot-link" onClick={() => enterAuth("forgot")}>
                Forgot password?
              </button>
            )}
            {error && <p role="alert" className="public-form-error">{error}</p>}
            <button type="submit" className="primary-button public-submit">
              {isLogin ? "Log in" : "Create account"} <ArrowRight size={15} />
            </button>
          </form>
          <p className="auth-switch">
            {isLogin ? "New to VyRo?" : "Already have an account?"}
            <button type="button" onClick={() => enterAuth(isLogin ? "signup" : "login")}>
              {isLogin ? "Create account" : "Log in"}
            </button>
          </p>
        </section>
      </main>
    )
  }

  if (screen === "forgot") {
    return (
      <main className="public-shell public-onboarding-shell">
        <header className="public-topbar">
          <button type="button" className="public-back-link" onClick={() => enterAuth("login")}>
            <ArrowLeft size={15} /> Back to login
          </button>
          <span className="public-brand">
            <span>Vy<span>Ro</span></span>
          </span>
          <span className="public-login-spacer" />
        </header>
        <section className="public-card-wrap auth-card-wrap">
          {resetSent ? (
            <div className="reset-success">
              <span className="confirmation-mark"><CheckCircle2 size={25} /></span>
              <p className="eyebrow">DEMO PASSWORD RESET</p>
              <h1>Check your inbox.</h1>
              <p className="public-section-description">
                We’ve simulated a reset link for <strong>{identifier || "your account"}</strong>. No email was actually sent.
              </p>
              <button type="button" className="primary-button public-continue" onClick={() => enterAuth("login")}>
                Return to log in <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow">ACCOUNT ACCESS</p>
              <h1>Let’s get you back in.</h1>
              <p className="public-section-description">
                Share the email or phone number connected to your account.
              </p>
              <form
                className="public-auth-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!identifier.trim()) {
                    setError("Enter your email or phone number first.")
                  } else {
                    setError("")
                    setResetSent(true)
                  }
                }}
                onKeyDown={EnterKeyGuard}
                noValidate
              >
                <label htmlFor="reset-identifier">
                  Email or phone number
                  <input
                    id="reset-identifier"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    placeholder="you@example.com"
                    inputMode="email"
                  />
                </label>
                {error && <p role="alert" className="public-form-error">{error}</p>}
                <button type="submit" className="primary-button public-submit">
                  Send a reset link <ArrowRight size={15} />
                </button>
              </form>
              <p className="public-security-note">
                <ShieldCheck size={13} /> Reset email is simulated in this frontend prototype.
              </p>
            </>
          )}
        </section>
      </main>
    )
  }

  if (screen === "verification") {
    return (
      <main className="public-shell public-onboarding-shell">
        <header className="public-topbar">
          <button type="button" className="public-back-link" onClick={goBack}>
            <ArrowLeft size={15} /> Back
          </button>
          <span className="public-brand">
    
          </span>
          <span className="public-login-spacer" />
        </header>
        <section className="public-card-wrap auth-card-wrap verification-wrap">
          <span className="verification-emblem"><ShieldCheck size={22} /></span>
          <p className="eyebrow">ONE LAST CHECK</p>
          <h1>Check it’s really you.</h1>
          <p className="public-section-description">
            Enter the six-digit code we’ve sent to <strong>{identifier || "your contact"}</strong>.
          </p>
          <form className="verification-form" onSubmit={submitCode} onKeyDown={EnterKeyGuard} noValidate>
            <label className="sr-only" htmlFor="verification-code">Six-digit verification code</label>
            <input
              id="verification-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="••••••"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            />
            <small>For this demo, use <strong>123456</strong></small>
            {error && <p role="alert" className="public-form-error">{error}</p>}
            <button type="submit" className="primary-button public-submit">
              Verify account <ArrowRight size={15} />
            </button>
          </form>
          <button
            type="button"
            className="resend-code"
            onClick={() => {
              setError("")
              setCode("")
              onToast("A fresh demo verification code is ready: 123456.")
            }}
          >
            Didn’t receive a code? <strong>Resend code</strong>
          </button>
          <p className="public-security-note">
            <ShieldCheck size={13} /> Code entry is simulated. No text message or email has been sent.
          </p>
        </section>
      </main>
    )
  }

  return (
    <main className="public-shell public-onboarding-shell">
      <header className="public-topbar">
        <button type="button" className="public-back-link" onClick={goBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <span className="public-login-spacer" />
      </header>
      <section className="public-card-wrap location-onboarding">
        <span className="location-emblem"><MapPin size={21} /></span>
        <p className="eyebrow">A LITTLE CLOSER TO HOME</p>
        <h1> works better with your location.</h1>
        <p className="public-section-description">
          Your location helps us find things and services around you. Your area is always yours to change.
        </p>
        <button type="button" className="primary-button public-submit" onClick={handleAllowLocation}>
          Allow location <Crosshair size={16} />
        </button>
        {!manualLocation ? (
          <button type="button" className="manual-location-link" onClick={() => setManualLocation(true)}>
            Pick manually
          </button>
        ) : (
          <div className="manual-picker-group">
            <div className="manual-location-fields">
              <label htmlFor="global-country">
                Country
                <select
                  id="global-country"
                  value={selectedCountry}
                  onChange={(e) => {
                    setSelectedCountry(e.target.value)
                    setSelectedState(globalData.find(c => c.country === e.target.value).states[0].name)
                  }}
                >
                  {globalData.map((item) => (
                    <option key={item.country} value={item.country}>{item.country}</option>
                  ))}
                </select>
              </label>
              <label htmlFor="global-state">
                State / Region
                <select
                  id="global-state"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  {globalData.find(c => c.country === selectedCountry)?.states.map((item) => (
                    <option key={item.name} value={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <button type="button" className="secondary-button public-submit" onClick={handleManualComplete}>
              Use this area <Check size={14} />
            </button>
          </div>
        )}
        <button type="button" className="skip-location-link" onClick={handleSkip}>
          Skip for now
        </button>
        <p className="public-security-note">
          <ShieldCheck size={13} /> Location permission is simulated. Your device location is never requested.
        </p>
      </section>
    </main>
  )
}
