import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, Eye, EyeOff, Mail, Check } from 'lucide-react';

export default function BenjafaAuth() {
  // Load Nunito Sans and Urbanist fonts
  if (typeof document !== 'undefined') {
    const link1 = document.createElement('link');
    link1.href = 'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;700&display=swap';
    link1.rel = 'stylesheet';
    document.head.appendChild(link1);
    
    const link2 = document.createElement('link');
    link2.href = 'https://fonts.googleapis.com/css2?family=Urbanist:wght@400&display=swap';
    link2.rel = 'stylesheet';
    document.head.appendChild(link2);
  }
  const [currentScreen, setCurrentScreen] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [countdown, setCountdown] = useState(100);

  const handleLogin = () => {
    // Simple client-side redirect after "login" — keep logic minimal as requested
    // If email and password are provided, navigate to home
    if (email && password) {
      if (typeof window !== 'undefined') {
        window.location.href = '/home'
      }
    }
  };

  const handleForgotPassword = () => {
    setCurrentScreen('verify');
  };

  const handleVerifyEmail = () => {
    setCurrentScreen('createPassword');
  };

  const handleCreatePassword = () => {
    setCurrentScreen('success');
    setTimeout(() => {
      setCurrentScreen('login');
    }, 3000);
  };

  const handleResendCode = () => {
    setCountdown(100);
  };

  // Login Screen
  if (currentScreen === 'login') {
    return (
  <div className="min-h-screen bg-white flex items-start justify-center px-4">
        <div className="w-full">
          {/* Logo */}
          <div className="flex items-center mb-8 pt-0">
            <Image
              src="/Benjafa Logo 1.png"
              alt="Benjafa Logo"
              width={120}
              height={32}
              className="h-8"
            />
          </div>

          {/* Login Form */}
          <div>
            <h1 className="font-bold text-gray-900 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '20px', lineHeight: '140%', letterSpacing: '0%', verticalAlign: 'bottom' }}>
              Log in
            </h1>
            <p className="text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
              Enter your log in credentials to start transactions.
            </p>

            <div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%', verticalAlign: 'bottom' }}>
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="mb-2">
                <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%', verticalAlign: 'bottom' }}>
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="text-right mb-6">
                <button
                  type="button"
                  onClick={() => setCurrentScreen('forgot')}
                  className="text-sm text-blue-600 hover:underline"
                  style={{ fontFamily: 'Nunito Sans', fontWeight: 600, fontSize: '14px', lineHeight: '100%', letterSpacing: '-2%', textAlign: 'right', verticalAlign: 'bottom' }}
                >
                  Forgot password
                </button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                style={{ fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%', textAlign: 'center', verticalAlign: 'middle' }}
              >
                Log in
              </button>
            </div>

            <p className="text-center text-gray-600 mt-6" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '16px', lineHeight: '120%', letterSpacing: '0%', textAlign: 'center', verticalAlign: 'middle' }}>
              Don&apos;t have an account?{' '}
              <span className="text-blue-600 font-medium hover:underline cursor-pointer" style={{ fontFamily: 'Urbanist', fontWeight: 400, fontSize: '16px', lineHeight: '120%', letterSpacing: '0%', textAlign: 'center', verticalAlign: 'middle' }}>
                Sign up
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Forgot Password Screen
  if (currentScreen === 'forgot') {
    return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
  <div className="w-full pt-4">
          <button
            onClick={() => setCurrentScreen('login')}
            className="mb-6 text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft size={24} />
          </button>

          <h1 className="font-bold text-gray-900 mb-2" style={{ fontFamily: 'Nunito Sans', fontSize: '20px', lineHeight: '140%', letterSpacing: '0%' }}>
            Forgot password
          </h1>
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
            Enter email address below to proceed.
          </p>

          <div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
                Email address
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <button
              onClick={handleForgotPassword}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              style={{ fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%' }}
            >
              Proceed
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Verify Email Screen
  if (currentScreen === 'verify') {
    return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
  <div className="w-full pt-4">
          <button
            onClick={() => setCurrentScreen('forgot')}
            className="mb-6 text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft size={24} />
          </button>

          <h1 className="font-bold text-gray-900 mb-2" style={{ fontFamily: 'Nunito Sans', fontSize: '20px', lineHeight: '140%', letterSpacing: '0%' }}>
            Verify email
          </h1>
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
            Enter the <span className="font-medium">code</span> sent to your email address{' '}
            <span className="font-medium">a**********9@gmail.com.</span>
          </p>

          <div>
            <div className="mb-2">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
                Enter Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="OTP Code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-12"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600" size={20} />
              </div>
            </div>

            <div className="text-center mb-6">
              <p className="text-gray-500 mb-1" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '12px', lineHeight: '140%', letterSpacing: '0%' }}>
                Code expires in 1.00s
              </p>
              <p className="text-gray-600" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '12px', lineHeight: '140%', letterSpacing: '0%' }}>
                Didn&apos;t get a code?{' '}
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Resend code
                </button>
              </p>
            </div>

            <button
              onClick={handleVerifyEmail}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              style={{ fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%' }}
            >
              Verify email address
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Create Password Screen
  if (currentScreen === 'createPassword') {
    return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
  <div className="w-full pt-4">
          <button
            onClick={() => setCurrentScreen('verify')}
            className="mb-6 text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft size={24} />
          </button>

          <h1 className="font-bold text-gray-900 mb-2" style={{ fontFamily: 'Nunito Sans', fontSize: '20px', lineHeight: '140%', letterSpacing: '0%' }}>
            Create password
          </h1>
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans', fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
            Enter new password to proceed
          </p>

          <div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
                New password
              </label>
              <input
                type="password"
                placeholder="············"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div className="mb-2">
              <label className="block text-gray-700 mb-2" style={{ fontFamily: 'Nunito Sans', fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' }}>
                Confirm password
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="············"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-12"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  <EyeOff size={20} />
                </button>
              </div>
            </div>

            <div className="text-right mb-6">
              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password
              </button>
            </div>

            <button
              onClick={handleCreatePassword}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              style={{ fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%' }}
            >
              Reset Password
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success Screen
  if (currentScreen === 'success') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  <div className="bg-white rounded-2xl p-8 w-full text-center relative overflow-hidden">
          {/* Confetti */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full animate-pulse"
                style={{
                  background: ['#ef4444', '#3b82f6', '#eab308', '#22c55e', '#a855f7'][i % 5],
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          {/* Success Icon */}
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center transform rotate-12">
              <Check size={40} className="text-white" strokeWidth={3} />
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Password Created!</h2>
          <p className="text-sm text-gray-500 mb-4">Please wait......</p>
          <p className="text-sm text-gray-500 mb-6">You will be directed....</p>

          {/* Loading Spinner */}
          <div className="flex justify-center">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}