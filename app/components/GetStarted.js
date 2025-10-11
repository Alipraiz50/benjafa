"use client"
import { useState, useEffect, useRef } from "react"
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Mail, ArrowLeft, HelpCircle, Check } from 'lucide-react'

// SpeckledBackground: canvas-based speckle pattern used on the initial splash
function SpeckledBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const setSizeAndDraw = () => {
      // Support high-DPI displays
      const dpr = window.devicePixelRatio || 1
      const width = Math.floor(window.innerWidth)
      const height = Math.floor(window.innerHeight)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Fill with light background
      ctx.fillStyle = '#f8f8f8'
      ctx.fillRect(0, 0, width, height)

      // Increase speckle intensity: higher density and slightly larger sizes
      const density = 18.0 // increased density (percent of pixels factor)
      const totalPixels = width * height
      const numberOfDots = Math.floor(totalPixels * density / 100)

      for (let i = 0; i < numberOfDots; i++) {
        const x = Math.random() * width
        const y = Math.random() * height

        // Add slightly more vivid blue variations, and include alpha to soften overlap
        const blueBase = 140 + Math.floor(Math.random() * 80) // 140-219
        const greenValue = 40 + Math.floor(Math.random() * 80) // 40-119
        const redValue = Math.floor(Math.random() * 40) // 0-39
        const alpha = (Math.random() * 0.6 + 0.4).toFixed(2) // 0.4 - 1.0
        ctx.fillStyle = `rgba(${redValue}, ${greenValue}, ${blueBase}, ${alpha})`

        // Bigger dot size range for stronger visible speckles
        const size = Math.random() * 1.6 + 0.6 // 0.6 - 2.2 px
        // Use rounded squares (fillRect is fine) and subpixel positioning
        ctx.fillRect(x, y, size, size)
      }
    }

    setSizeAndDraw()
    const handleResize = () => setSizeAndDraw()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ opacity: 0.15, pointerEvents: 'none', zIndex: 0 }}
    />
  )
}

// Keep the original splash component as a named export so we can reuse it.
export function BeniafaSplash() {
  // showSplash controls whether the splash (welcome/signup) is shown.
  // Start with splash visible first (true) so the splash page appears before the carousel.
  const [showSplash, setShowSplash] = useState(true)
  const [showSignup, setShowSignup] = useState(false)

  if (showSignup) {
    return <BenjafaSignup />
  }

  if (!showSplash) {
    // When a user clicks "Create Account" on the savings slideshow,
    // open the signup flow directly.
    return <SavingsCarousel onCreateAccount={() => setShowSignup(true)} />
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Speckled canvas background (keeps existing layout and z-indexing) */}
      <SpeckledBackground />

      <div className="relative flex flex-col items-center justify-between h-full px-4 py-8" style={{ zIndex: 10 }}>
        <div className="flex-1 flex items-center justify-center w-full">
          <div className="flex items-center">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-2">
              <Image src="/b.png" alt="Benjafa logo" className="h-20 w-auto object-contain" width={80} height={80} priority />
              <span
                className="gradient-text"
                style={{
                  background: "linear-gradient(90deg, #4369E5 0%, #2380BA 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                enjafa
              </span>
            </h1>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <button
            // On the initial splash page, Get Started should go to the Savings slideshow.
            onClick={() => setShowSplash(false)}
            className="bg-[#0065CC] hover:bg-[#0052a3] text-white font-semibold rounded-lg transition-colors shadow-sm"
            style={{ width: "343px", height: "48px" }}
          >
            Get Started
          </button>

          <p className="text-center text-xs text-gray-500 tracking-wide">
            Inspired by the <span className="font-semibold">NDIC</span> , <span className="font-semibold">NIBSS</span>
          </p>
        </div>
      </div>
    </div>
  )
}

function BenjafaSignup() {
  const [email, setEmail] = useState("")
  const [showVerification, setShowVerification] = useState(false)

  const handleGetStarted = () => {
    if (email) {
      setShowVerification(true)
    }
  }

  if (showVerification) {
    return <EmailVerification email={email} />
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 px-6 pt-0">
        <div className="w-full">
          <div className="mb-2">
              <Image src="/Benjafa Logo 1.png" alt="Benjafa logo" className="h-10 w-auto object-contain" width={40} height={40} />
          </div>
          <h1
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontSize: "20px",
              lineHeight: "140%",
              letterSpacing: "0%",
              verticalAlign: "bottom",
              color: "#1A1A1A",
            }}
            className="mb-2"
          >
            Welcome to Benjafa
          </h1>
          <p
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "24px",
              letterSpacing: "0%",
              verticalAlign: "bottom",
              color: "#4B5563",
            }}
            className="mb-8"
          >
            Register to start saving with{" "}
            <span
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "0%",
                verticalAlign: "bottom",
                color: "#1A1A1A",
              }}
            >
              Benjafa
            </span>{" "}
            today!
          </p>

          <div className="mb-6">
            <label
              htmlFor="email"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                verticalAlign: "bottom",
                color: "#1A1A1A",
              }}
              className="block mb-2"
            >
              Email address
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
              />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <button
          onClick={handleGetStarted}
          style={{
            width: "100%",
            height: "48px",
            borderRadius: "8px",
            background: "#0065CC",
            fontFamily: "Nunito Sans",
            fontWeight: 700,
            fontSize: "16px",
            lineHeight: "140%",
            letterSpacing: "0.2%",
            textAlign: "center",
            verticalAlign: "middle",
            color: "white",
          }}
          className="hover:bg-blue-700 transition-colors mb-4"
        >
          Get Started
        </button>
        <p
          style={{
            fontFamily: "Nunito Sans",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "120%",
            letterSpacing: "0%",
            textAlign: "center",
            verticalAlign: "middle",
            color: "#4B5563",
          }}
        >
          Have an Account?{" "}
          <a
            href="#"
            style={{
              fontFamily: "Urbanist",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "120%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
            className="text-blue-600 hover:underline"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  )
}

function EmailVerification({ email }) {
  const [code, setCode] = useState("")
  const [showSignUpForm, setShowSignUpForm] = useState(false)

  const maskEmail = (email) => {
    const [username, domain] = email.split("@")
    if (username.length <= 1) return email
    return `${username[0]}${"•".repeat(username.length - 1)}@${domain}`
  }

  const handleVerify = () => {
    setShowSignUpForm(true)
  }

  if (showSignUpForm) {
    return <SignUpForm email={email} />
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 px-6 pt-0">
        <div className="w-full">
          <div className="mb-2">
            <Image src="/Benjafa Logo 1.png" alt="Benjafa logo" className="h-10 w-auto object-contain" width={40} height={40} />
          </div>
          <h1
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontSize: "20px",
              lineHeight: "140%",
              letterSpacing: "0%",
              verticalAlign: "bottom",
              color: "#1A1A1A",
            }}
            className="mb-2"
          >
            Verify email
          </h1>
          <p
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "24px",
              letterSpacing: "0%",
              verticalAlign: "bottom",
              color: "#4B5563",
            }}
            className="mb-1"
          >
            Enter the{" "}
            <span
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "0%",
                verticalAlign: "bottom",
                color: "#1A1A1A",
              }}
            >
              code
            </span>{" "}
            sent to your email address
          </p>
          <p
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "24px",
              letterSpacing: "0%",
              verticalAlign: "bottom",
              color: "#1A1A1A",
            }}
            className="mb-8"
          >
            {maskEmail(email)}
          </p>

          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder=""
                className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
              />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700" />
            </div>
            <p
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "120%",
                letterSpacing: "0%",
                verticalAlign: "bottom",
                color: "#6B7280",
              }}
              className="mt-3"
            >
              Code expires in 15:00
            </p>
            <p
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "120%",
                letterSpacing: "0%",
                verticalAlign: "bottom",
                color: "#6B7280",
              }}
              className="mt-3"
            >
              Didn&apos;t get a code?{" "}
              <button
                style={{
                  fontFamily: "Nunito Sans",
                  fontWeight: 600,
                  fontSize: "14px",
                  lineHeight: "120%",
                  letterSpacing: "0%",
                  verticalAlign: "bottom",
                }}
                className="text-blue-600 hover:underline"
              >
                Resend code
              </button>
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <button
          onClick={handleVerify}
          style={{
            width: "100%",
            height: "48px",
            borderRadius: "8px",
            background: "#0065CC",
            fontFamily: "Nunito Sans",
            fontWeight: 700,
            fontSize: "16px",
            lineHeight: "140%",
            letterSpacing: "0.2%",
            textAlign: "center",
            verticalAlign: "middle",
            color: "white",
          }}
          className="hover:bg-blue-700 transition-colors mb-4"
        >
          Verify email address
        </button>
        <p
          style={{
            fontFamily: "Nunito Sans",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "120%",
            letterSpacing: "0%",
            textAlign: "center",
            verticalAlign: "middle",
            color: "#4B5563",
          }}
        >
          Have an Account?{" "}
          <a
            href="#"
            style={{
              fontFamily: "Urbanist",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "120%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
            className="text-blue-600 hover:underline"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  )
}

function SignUpForm({ email }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: email || "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [showBVNVerification, setShowBVNVerification] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowBVNVerification(true)
  }

  if (showBVNVerification) {
    return <BVNVerification />
  }

  return (
    <div className="min-h-screen bg-white flex items-start justify-center pt-0 px-4">
      <div className="w-full">
        <div className="mb-2">
          <Image src="/Benjafa Logo 1.png" alt="Benjafa logo" className="h-8 w-auto object-contain" width={32} height={32} />
        </div>
        <h1
          className="mb-6"
          style={{
            fontFamily: "Nunito Sans",
            fontWeight: 700,
            fontSize: "20px",
            lineHeight: "140%",
            letterSpacing: "0%",
            color: "#1A1A1A",
          }}
        >
          Let&apos;s Get You Started
        </h1>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="firstName"
                className="block mb-1.5"
                style={{
                  fontFamily: "Nunito Sans",
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "140%",
                  letterSpacing: "0.2%",
                  color: "#374151",
                }}
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block mb-1.5"
                style={{
                  fontFamily: "Nunito Sans",
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "140%",
                  letterSpacing: "0.2%",
                  color: "#374151",
                }}
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block mb-1.5"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block mb-1.5"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              Phone Number
            </label>
            <div className="flex">
              <div className="flex items-center px-3 py-2.5 border border-r-0 border-gray-300 rounded-l-md bg-white">
                <span className="text-xl mr-1">🇮🇳</span>
                <span className="text-sm text-gray-700">+234</span>
                <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter phone no"
                value={formData.phone}
                onChange={handleChange}
                className="flex-1 px-3 py-2.5 border border-gray-300 rounded-r-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-1.5"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block mb-1.5"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              Confirm password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200 mt-6"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              textAlign: "center",
              verticalAlign: "middle",
              color: "white",
              padding: "12px 16px",
              borderRadius: "6px",
            }}
          >
            Proceed
          </button>

          <p
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "120%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
              color: "#4B5563",
            }}
          >
            Have an Account?{" "}
            <a
              href="#"
              style={{
                fontFamily: "Urbanist",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "120%",
                letterSpacing: "0%",
                textAlign: "center",
                verticalAlign: "middle",
              }}
              className="text-blue-600 hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

function SavingsCarousel({ onCreateAccount }) {
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % 3)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {currentPage === 0 && <SavingsPage1 onCreateAccount={onCreateAccount} />}
      {currentPage === 1 && <SavingsPage2 onCreateAccount={onCreateAccount} />}
      {currentPage === 2 && <SavingsPage3 onCreateAccount={onCreateAccount} />}
    </>
  )
}

function SavingsPage1({ onCreateAccount }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-br from-gray-50 to-white p-8 relative">
          <Image src="/Saving money.png" alt="Savings illustration" className="w-full h-auto" width={1200} height={600} />
        </div>

        <div className="px-6 pt-6 pb-8 text-center">
          <h1 className="text-gray-900 mb-3" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "24px", lineHeight: "140%", letterSpacing: "-1%", textAlign: "center", verticalAlign: "middle" }}>
            Savings
          </h1>
          <p className="mb-4" style={{ fontFamily: "Nunito Sans", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#4B5563" }}>
            Take control of your finances with <span className="text-blue-600 font-semibold">Benjafa</span>.<br />
            Send, save invest and manage your money.
          </p>
          <div className="w-full bg-gray-200 h-1 rounded-full mb-6">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: "30%" }}></div>
          </div>
          <button onClick={onCreateAccount} className="w-full hover:bg-blue-700 py-3.5 px-4 rounded-md mb-4 transition-colors" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", background: "#0065CC", color: "white" }}>
            Create Account
          </button>
          <p style={{ fontFamily: "Urbanist", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#4B5563" }}>
            Have an Account? <button onClick={() => window.location.href = '/login'} className="text-blue-600" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", textDecoration: "underline", textDecorationStyle: "solid" }}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  )
}

function SavingsPage2({ onCreateAccount }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-br from-gray-50 to-white p-8 relative">
          <Image src="/bro.png" alt="Savings illustration" className="w-full h-auto" width={1200} height={600} />
        </div>
        <div className="px-6 pt-6 pb-8 text-center">
          <h1 className="text-gray-900 mb-3" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "24px", lineHeight: "140%", letterSpacing: "-1%", textAlign: "center", verticalAlign: "middle" }}>
            Invest
          </h1>
          <p className="mb-4" style={{ fontFamily: "Nunito Sans", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#1A1A1AB2" }}>
            Invest and grow instantly with bank-level security and real-time tracking.
          </p>
          <div className="w-full bg-gray-200 h-1 rounded-full mb-6">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: "30%" }}></div>
          </div>
          <button onClick={onCreateAccount} className="w-full hover:bg-blue-700 py-3.5 px-4 rounded-md mb-4 transition-colors" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", background: "#0065CC", color: "white" }}>
            Create Account
          </button>
          <p style={{ fontFamily: "Urbanist", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#4B5563" }}>
            Have an Account? <button onClick={() => window.location.href = '/login'} className="text-blue-600" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", textDecoration: "underline", textDecorationStyle: "solid" }}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  )
}

function SavingsPage3({ onCreateAccount }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-br from-gray-50 to-white p-8 relative">
          <Image src="/pana.png" alt="Savings illustration" className="w-full h-auto" width={1200} height={600} />
        </div>
        <div className="px-6 pt-6 pb-8 text-center">
          <h1 className="mb-3" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "24px", lineHeight: "140%", letterSpacing: "-1%", textAlign: "center", verticalAlign: "middle", color: "#1A1A1A" }}>
            Build better habits
          </h1>
          <p className="mb-4" style={{ fontFamily: "Nunito Sans", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#1A1A1AB2" }}>
            Save smarter, stay consistent, and track progress instantly.
          </p>
          <div className="w-full bg-gray-200 h-1 rounded-full mb-6">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: "30%" }}></div>
          </div>
          <button onClick={onCreateAccount} className="w-full hover:bg-blue-700 py-3.5 px-4 rounded-md mb-4 transition-colors" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", background: "#0065CC", color: "white" }}>
            Create Account
          </button>
          <p style={{ fontFamily: "Urbanist", fontWeight: 400, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", color: "#4B5563" }}>
            Have an Account? <a href="#" className="text-blue-600" style={{ fontFamily: "Nunito Sans", fontWeight: 700, fontSize: "16px", lineHeight: "120%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle", textDecoration: "underline", textDecorationStyle: "solid" }}>Sign in</a>
          </p>
        </div>
      </div>
    </div>
  )
}

function BVNVerification() {
  const [selectedOption, setSelectedOption] = useState('BVN')
  const [showNINVerification, setShowNINVerification] = useState(false)
  const [showPINCreation, setShowPINCreation] = useState(false)
  const [bvnValue, setBvnValue] = useState('')
  const [dobValue, setDobValue] = useState('')

  const handleVerifyBVN = () => {
    setShowPINCreation(true)
  }

  if (showPINCreation) {
    return <PINCreationFlow />
  }

  if (showNINVerification) {
    return <NINVerification onBackToBVN={() => setShowNINVerification(false)} />
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full bg-white">
        <div className="p-8 border-b border-gray-200">
          <button className="flex items-center text-blue-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="mt-6">
            <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
          </div>
        </div>

        <div className="p-8">
          <h1
            className="mb-3"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontStyle: "Bold",
              fontSize: "20px",
              lineHeight: "140%",
              letterSpacing: "0%",
              color: "#1A1A1A",
            }}
          >
            Enter Your BVN or NIN
          </h1>
          <p
            className="mb-10"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              color: "#6B7280",
            }}
          >
            Please provide either your BVN or NIN Number
          </p>

          <p
            className="mb-5"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 600,
              fontStyle: "SemiBold",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              color: "#374151",
            }}
          >
            Select Either BVN or NIN
          </p>
          <div className="flex gap-3 mb-10">
            <button
              onClick={() => setSelectedOption('BVN')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                selectedOption === 'BVN'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontStyle: "Bold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
              }}
            >
              BVN
            </button>
            <button
              onClick={() => {
                setSelectedOption('NIN')
                setShowNINVerification(true)
              }}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                selectedOption === 'NIN'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontStyle: "Bold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
              }}
            >
              NIN
            </button>
          </div>

          <div className="mb-8">
            <label
              className="block mb-3"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontStyle: "SemiBold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              BVN
            </label>
            <input
              type="text"
              placeholder="Enter your BVN"
              value={bvnValue}
              onChange={(e) => setBvnValue(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
          </div>

          <div className="mb-8">
            <label
              className="block mb-3"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontStyle: "SemiBold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              Date of Birth
            </label>
            <input
              type="text"
              placeholder="Enter date of birth (as registered in your BVN)"
              value={dobValue}
              onChange={(e) => setDobValue(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mb-10">
            <div className="flex items-start gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p
                  className="mb-1"
                  style={{
                    fontFamily: "Nunito Sans",
                    fontWeight: 500,
                    fontStyle: "Medium",
                    fontSize: "16px",
                    lineHeight: "140%",
                    letterSpacing: "0.2%",
                    verticalAlign: "middle",
                    color: "#1A1A1A",
                  }}
                >
                  Help
                </p>
                <p
                  style={{
                    fontFamily: "Nunito Sans",
                    fontWeight: 400,
                    fontStyle: "Regular",
                    fontSize: "14px",
                    lineHeight: "140%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#6B7280",
                  }}
                >
                  Dial *565*0# with the mobile number linked to your BVN to get your BVN details.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleVerifyBVN}
            className="w-full bg-blue-600 text-white py-3.5 rounded-lg hover:bg-blue-700 transition-colors mb-8"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontStyle: "Bold",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Verify BVN
          </button>

          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-sm flex items-center justify-center">
              <svg
                className="w-2 h-2 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "Urbanist",
                fontWeight: 600,
                fontStyle: "SemiBold",
                fontSize: "13px",
                lineHeight: "120%",
                letterSpacing: "0%",
                verticalAlign: "middle",
                color: "#6B7280",
              }}
            >
              Licensed by the CBN and insured by the NDIC
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function NINVerification({ onBackToBVN }) {
  const [selectedOption, setSelectedOption] = useState('NIN')
  const [showPINCreation, setShowPINCreation] = useState(false)
  const [ninValue, setNinValue] = useState('')

  const handleVerifyNIN = () => {
    setShowPINCreation(true)
  }

  if (showPINCreation) {
    return <PINCreationFlow />
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full bg-white">
        <div className="p-8 border-b border-gray-200">
          <button className="flex items-center text-blue-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="mt-6">
            <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
          </div>
        </div>

        <div className="p-8">
          <h1
            className="mb-3"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontStyle: "Bold",
              fontSize: "20px",
              lineHeight: "140%",
              letterSpacing: "0%",
              color: "#1A1A1A",
            }}
          >
            Enter Your BVN or NIN
          </h1>
          <p
            className="mb-10"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              color: "#6B7280",
            }}
          >
            Please provide either your BVN or NIN Number
          </p>

          <p
            className="mb-5"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 600,
              fontStyle: "SemiBold",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              color: "#374151",
            }}
          >
            Select Either BVN or NIN
          </p>
          <div className="flex gap-3 mb-10">
            <button
              onClick={() => {
                setSelectedOption('BVN')
                onBackToBVN()
              }}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                selectedOption === 'BVN'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontStyle: "Bold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
              }}
            >
              BVN
            </button>
            <button
              onClick={() => setSelectedOption('NIN')}
              className={`flex-1 py-3 px-4 rounded-lg transition-colors ${
                selectedOption === 'NIN'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 700,
                fontStyle: "Bold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
              }}
            >
              NIN
            </button>
          </div>

          <div className="mb-10">
            <label
              className="block mb-3"
              style={{
                fontFamily: "Nunito Sans",
                fontWeight: 600,
                fontStyle: "SemiBold",
                fontSize: "16px",
                lineHeight: "140%",
                letterSpacing: "0.2%",
                color: "#374151",
              }}
            >
              NIN
            </label>
            <input
              type="text"
              placeholder="Enter your NIN"
              value={ninValue}
              onChange={(e) => setNinValue(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
          </div>

          <button
            onClick={handleVerifyNIN}
            className="w-full bg-blue-600 text-white py-3.5 rounded-lg hover:bg-blue-700 transition-colors mb-8"
            style={{
              fontFamily: "Nunito Sans",
              fontWeight: 700,
              fontStyle: "Bold",
              fontSize: "16px",
              lineHeight: "140%",
              letterSpacing: "0.2%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Verify NIN
          </button>

          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-sm flex items-center justify-center">
              <svg
                className="w-2 h-2 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "Urbanist",
                fontWeight: 600,
                fontStyle: "SemiBold",
                fontSize: "13px",
                lineHeight: "120%",
                letterSpacing: "0%",
                verticalAlign: "middle",
                color: "#6B7280",
              }}
            >
              Licensed by the CBN and insured by the NDIC
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function PINCreationFlow() {
  const [step, setStep] = useState(1)
  const [pin, setPin] = useState(['', '', '', ''])
  const [confirmPin, setConfirmPin] = useState(['', '', '', ''])
  const [showConfetti, setShowConfetti] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleContinueFromCreate = () => {
    if (pin.every(digit => digit !== '')) {
      setStep(2)
    }
  }

  const handleContinueFromConfirm = () => {
    if (confirmPin.every(digit => digit !== '')) {
      setStep(3)
      setShowConfetti(true)
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
      }, 3000)
    }
  }

  // navigate to home when confetti is active and loading finished
  useEffect(() => {
    if (showConfetti && !isLoading) {
      router.replace('/home')
    }
  }, [showConfetti, isLoading, router])

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
      setConfirmPin(['', '', '', ''])
    }
  }

  if (step === 1) {
    return <CreatePIN pin={pin} setPin={setPin} onContinue={handleContinueFromCreate} />
  }

  if (step === 2) {
    return <ConfirmPIN confirmPin={confirmPin} setConfirmPin={setConfirmPin} onContinue={handleContinueFromConfirm} onBack={handleBack} />
  }

  return <PINSuccess showConfetti={showConfetti} isLoading={isLoading} />
}

function CreatePIN({ pin, setPin, onContinue }) {
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)]

  const handleChange = (index, value) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return

    const newPin = [...pin]
    newPin[index] = value
    setPin(newPin)

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full bg-white rounded-lg shadow-sm p-6">
        <button className="mb-6">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>

        <div className="mb-8">
          <div className="w-full bg-gray-200 h-1 rounded-full mb-8">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: '50%' }}></div>
          </div>
        </div>

        <h1 className="mb-2" style={{
          fontFamily: "Nunito Sans",
          fontWeight: 700,
          fontStyle: "Bold",
          fontSize: "20px",
          lineHeight: "140%",
          letterSpacing: "0%",
          verticalAlign: "bottom",
          color: "#1A1A1A"
        }}>Create PIN</h1>
        <p className="mb-8" style={{
          fontFamily: "Nunito Sans",
          fontWeight: 500,
          fontStyle: "Medium",
          fontSize: "16px",
          lineHeight: "140%",
          letterSpacing: "0%",
          verticalAlign: "bottom",
          color: "#0065CC"
        }}>Create a 4-digit PIN to set an extra layer of security for you</p>

        <div className="flex justify-center gap-4 mb-32">
          {pin.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-16 h-16 border-2 border-blue-200 rounded-lg text-center text-2xl font-semibold focus:outline-none focus:border-blue-600 bg-blue-50"
            />
          ))}
        </div>

        <button
          onClick={onContinue}
          disabled={!pin.every(digit => digit !== '')}
          className="w-full bg-blue-600 text-white py-3.5 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
          style={{
            fontFamily: "Nunito Sans",
            fontWeight: 700,
            fontStyle: "Bold",
            fontSize: "16px",
            lineHeight: "140%",
            letterSpacing: "0.2%",
            textAlign: "center",
            verticalAlign: "middle"
          }}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function ConfirmPIN({ confirmPin, setConfirmPin, onContinue, onBack }) {
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)]

  const handleChange = (index, value) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return

    const newPin = [...confirmPin]
    newPin[index] = value
    setConfirmPin(newPin)

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !confirmPin[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full bg-white rounded-lg shadow-sm p-6">
        <button onClick={onBack} className="mb-6">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>

        <div className="mb-8">
          <div className="w-full bg-gray-200 h-1 rounded-full mb-8">
            <div className="bg-blue-600 h-1 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        <h1 className="mb-2" style={{
          fontFamily: "Nunito Sans",
          fontWeight: 700,
          fontStyle: "Bold",
          fontSize: "20px",
          lineHeight: "140%",
          letterSpacing: "0%",
          verticalAlign: "bottom",
          color: "#1A1A1A"
        }}>Confirm PIN</h1>
        <p className="mb-8" style={{
          fontFamily: "Nunito Sans",
          fontWeight: 500,
          fontStyle: "Medium",
          fontSize: "16px",
          lineHeight: "140%",
          letterSpacing: "0%",
          verticalAlign: "bottom",
          color: "#0065CC"
        }}>Create a 4-digit PIN to set an extra layer of security for you</p>

        <div className="flex justify-center gap-4 mb-32">
          {confirmPin.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-16 h-16 border-2 border-blue-200 rounded-lg text-center text-2xl font-semibold focus:outline-none focus:border-blue-600 bg-blue-50"
            />
          ))}
        </div>

        <button
          onClick={onContinue}
          disabled={!confirmPin.every(digit => digit !== '')}
          className="w-full bg-blue-600 text-white py-3.5 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
          style={{
            fontFamily: "Nunito Sans",
            fontWeight: 700,
            fontStyle: "Bold",
            fontSize: "16px",
            lineHeight: "140%",
            letterSpacing: "0.2%",
            textAlign: "center",
            verticalAlign: "middle"
          }}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function PINSuccess({ showConfetti, isLoading }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {showConfetti && <Confetti />}
      
      <div className="w-full">
        <div className="mb-8">
          <div className="w-full bg-gray-300 h-1 rounded-full"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center relative">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
          </div>

          <h1 className="text-xl font-bold text-gray-900 mb-3">PIN created Successful!</h1>
          
          <p className="text-sm text-gray-500 mb-2">Please wait....</p>
          <p className="text-sm text-gray-500 mb-8">You will be directed...</p>

          {isLoading && (
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Confetti() {
  const confettiColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    animationDelay: Math.random() * 3,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 rounded-full animate-confetti"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            animationDelay: `${piece.animationDelay}s`,
            top: '-10px',
          }}
        />
      ))}
      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti 3s linear forwards;
        }
      `}</style>
    </div>
  )
}

// --- New: Welcome loading screen (shows first for 5s) ---
function WelcomeLoadingPage() {
  // small loading page that uses the speckled background canvas
  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden flex items-center justify-center">
      <SpeckledBackground />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        <h1
          style={{
            fontFamily: 'Markazi Text',
            fontWeight: 600,
            fontStyle: 'normal',
            fontSize: '48px',
            lineHeight: '140%',
            letterSpacing: '-2%',
            textAlign: 'center',
            verticalAlign: 'middle',
            color: '#0065CC',
            marginBottom: '48px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
            <span>Welcome to</span>
            <Image src="/right.png" alt="right" width={48} height={48} className="inline-block" />
          </span>
        </h1>

        <div className="mt-12">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    </div>
  )
}

// Default export: wrapper that shows WelcomeLoadingPage for 5 seconds then the splash
export default function WelcomeAndSplash() {
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    const timeout = setTimeout(() => setShowWelcome(false), 5000)
    return () => clearTimeout(timeout)
  }, [])

  if (showWelcome) return <WelcomeLoadingPage />
  return <BeniafaSplash />
}