import React, { useState } from 'react';
import { ChevronLeft, User, Mail, Phone, Calendar, MapPin, CreditCard, Building2, Shield, Bell, Clock, HelpCircle, MessageSquare, FileText, Lock, Plus, Edit2, Check, LogOut } from 'lucide-react';

// Inline typography styles requested by user (applied directly in this file)
const typography = {
  // Header title (e.g., "Personal Information", "Linked Bank Accounts", ...)
  headerTitle: {
    fontFamily: 'Means Web, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '18px',
    lineHeight: '1.4',
    letterSpacing: '-0.02em', // approx -2%
    verticalAlign: 'middle',
  },
  // Header right action text (Edit / Add)
  headerAction: {
    fontFamily: 'Avenir, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '14px',
    lineHeight: '1.4',
    letterSpacing: '-0.02em',
    verticalAlign: 'middle',
  },
  // Profile card name (Sarah Johnson, Identity Verified, etc.)
  profileName: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 700,
    fontStyle: 'bold',
    fontSize: '16px',
    lineHeight: '1.4',
    letterSpacing: '0px',
    verticalAlign: 'middle',
  },
  // Profile card subtitle / joined since
  profileSubtitle: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '12px',
    lineHeight: '1.4',
    letterSpacing: '0px',
    verticalAlign: 'middle',
  },
  // Section headings like "Basic Information", "Address", "Document Verification"
  sectionHeading: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 500,
    fontStyle: 'medium',
    fontSize: '16px',
    lineHeight: '1.4',
    letterSpacing: '0.002em', // approx 0.2%
    verticalAlign: 'middle',
  },
  // Labels for inputs (First Name, Email Address, etc.)
  label: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 500,
    fontStyle: 'medium',
    fontSize: '14px',
    lineHeight: '1.4',
    letterSpacing: '0',
    verticalAlign: 'bottom',
    display: 'block',
    marginBottom: '4px',
    color: '#4B5563', // tailwind gray-600-ish for consistency
  },
  // Input value text (read-only inputs showing user data)
  inputText: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 500,
    fontStyle: 'medium',
    fontSize: '14px',
    lineHeight: '1.4',
    letterSpacing: '0',
    verticalAlign: 'middle',
  },
  // Menu / list item title (e.g., "GT Bank", "First Bank", "Biometric Login")
  menuTitle: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 500,
    fontStyle: 'medium',
    fontSize: '16px',
    lineHeight: '1.4',
    letterSpacing: '0.002em',
    verticalAlign: 'middle',
    color: '#1F2937', // tailwind gray-800
  },
  // Menu / list item subtitle (e.g., "Savings ****4826", small explanatory text)
  menuSubtitle: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize: '14px',
    lineHeight: '1.4',
    letterSpacing: '0',
    verticalAlign: 'middle',
    color: '#6B7280', // tailwind gray-500
  },
  // Button text (Edit / Add) - bold
  buttonTextBold: {
    fontFamily: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    fontWeight: 700,
    fontStyle: 'bold',
    fontSize: '16px',
    lineHeight: '1.4',
    letterSpacing: '0.002em',
    textAlign: 'center',
    verticalAlign: 'middle',
  },
};

const BenejitApp = ({ initialScreen }) => {
  const [currentScreen, setCurrentScreen] = useState(initialScreen || 'personal');

  // update screen if parent changes initialScreen
  React.useEffect(() => {
    if (initialScreen) setCurrentScreen(initialScreen);
  }, [initialScreen]);

  const Header = ({ title, onBack, rightAction, rightText }) => (
    <div className="relative p-4 bg-white">
      <div className="flex items-center">
        {/* Left: back button moved slightly left to separate from title and given extra padding */}
        <div className="flex items-center mr-3" style={{ paddingRight: 6 }}>
          <button onClick={onBack} className="flex items-center text-gray-600" aria-label="back" style={{ paddingLeft: 2 }}>
            <ChevronLeft size={20} />
          </button>
        </div>

        {/* Title sits to the right of the icon with explicit padding so they don't join */}
        <div style={{display: 'flex', alignItems: 'center', paddingLeft: 4}}>
          <h1 className="text-left" style={{...typography.headerTitle, color: '#131313', marginLeft: 8}}>{title}</h1>
        </div>

        {/* Push the right action to the far right but nudge it slightly left and set color */}
        <div className="flex-1 flex justify-end">
          <div style={{marginRight: 8}}>
            {rightAction && (
              <button onClick={rightAction} style={{...typography.headerAction, color: '#131313', marginRight: '6px'}}>
                {rightText}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const ProfileCard = ({ name, subtitle }) => (
    <div className="mx-4 mt-4 bg-blue-600 rounded-lg p-6 text-white text-center">
      <div className="w-16 h-16 bg-white rounded-full mx-auto mb-3 flex items-center justify-center">
        <User size={32} className="text-blue-600" />
      </div>
      <h2 style={typography.profileName}>{name}</h2>
      <p style={{...typography.profileSubtitle, marginTop: '4px', color: 'rgba(255,255,255,0.9)'}}>{subtitle}</p>
    </div>
  );

  const InputField = ({ icon: Icon, label, value, type = "text" }) => (
    <div className="mb-4">
      <label style={typography.label}>{label}</label>
      <div className="flex items-center border border-gray-300 rounded-lg p-3">
        <Icon size={18} className="text-blue-600 mr-2" />
        <input 
          type={type}
          value={value}
          className="flex-1 outline-none"
          style={typography.inputText}
          readOnly
        />
      </div>
    </div>
  );

  const MenuItem = ({ icon: Icon, title, subtitle, hasToggle, isToggled, hasChevron, status }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-100">
      <div className="flex items-center flex-1">
        <Icon size={20} className="text-blue-600 mr-3" />
        <div className="flex-1">
          <p style={typography.menuTitle}>{title}</p>
          {subtitle && <p style={{...typography.menuSubtitle, marginTop: '2px'}}>{subtitle}</p>}
        </div>
      </div>
      {hasToggle && (
        <div className={`w-12 h-6 rounded-full ${isToggled ? 'bg-blue-600' : 'bg-gray-300'} relative transition-colors`}>
          <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 ${isToggled ? 'right-0.5' : 'left-0.5'} transition-all`} />
        </div>
      )}
      {status && (
        <span className="text-xs text-green-600">{status}</span>
      )}
      {hasChevron && <ChevronLeft size={18} className="text-gray-400 rotate-180" />}
    </div>
  );

  const Button = ({ children, onClick, variant = "primary" }) => (
    <button 
      onClick={onClick}
      className={`w-full py-3 rounded-lg ${
        variant === "primary" ? "bg-blue-600 text-white" : "bg-white text-blue-600 border border-blue-600"
      }`}
      style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}
    >
      <span style={typography.buttonTextBold}>{children}</span>
    </button>
  );

  const PersonalInformation = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Personal Information" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Sarah Johnson" subtitle="Member Since March 2023" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="mb-4" style={typography.sectionHeading}></h3>
        <div className="grid grid-cols-2 gap-4">
          <InputField icon={User} label="First Name" value="" />
          <InputField icon={User} label="Last Name" value="" />
        </div>
        <InputField icon={Mail} label="Email Address" value="sarahjohnson@email.com" />
        <InputField icon={Phone} label="Phone Number" value="+1 (555) 234-5678" />
        <InputField icon={Calendar} label="Date of Birth" value="MM/DD/YYYY" />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="mb-4" style={typography.sectionHeading}>Address</h3>
        <InputField icon={MapPin} label="Street Address" value="123 Main Street" />
        <InputField icon={Building2} label="City" value="San Francisco" />
        <div className="grid grid-cols-2 gap-4">
          <InputField icon={MapPin} label="State" value="CA" />
          <InputField icon={MapPin} label="ZIP Code" value="94102" />
        </div>
        
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const LinkedBankAccounts = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Linked Bank Accounts" onBack={() => {}} rightAction={() => {}} rightText="Add" />
      
        <div className="p-4 space-y-3">
        <div className="bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Building2 size={20} className="text-blue-600 mr-3" />
            <div>
              <p style={typography.menuTitle}>GT Bank</p>
              <p style={typography.menuSubtitle}>Savings ****4625</p>
            </div>
          </div>
          <button className="text-xs" style={{...typography.menuSubtitle, color: '#ef4444'}}>Remove</button>
        </div>

        <div className="bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Building2 size={20} className="text-blue-600 mr-3" />
            <div>
              <p style={typography.menuTitle}>First Bank</p>
              <p style={typography.menuSubtitle}>Savings ****4826</p>
            </div>
          </div>
          <button className="text-xs" style={{...typography.menuSubtitle, color: '#ef4444'}}>Remove</button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white">
        <Button>Add</Button>
      </div>
    </div>
  );

  const KYCVerification = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="KYC Verification" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Identity Verified" subtitle="Your account is fully verified" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Document Verification</h3>
        <MenuItem icon={FileText} title="Government ID" status="Saved" />
        <MenuItem icon={FileText} title="Proof of Address" status="Saved" />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Verified Information</h3>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-500">Full Name</p>
            <p className="text-sm font-medium mt-1">Sarah Johnson</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Address</p>
            <p className="text-sm font-medium mt-1">123 Main Street, Akuja</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Address</p>
            <p className="text-sm font-medium mt-1">123 Main Street, Akuja</p>
          </div>
        </div>
        
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const SecuritySettings = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Security Settings" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Security Score: Excellent" subtitle="Your account is well protected" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Authentication</h3>
        <MenuItem icon={Shield} title="Biometric Login" subtitle="Use fingerprint or face ID to login" hasToggle isToggled />
        <MenuItem icon={Shield} title="Two-Factor Authentication" subtitle="Add an extra layer of security" hasToggle isToggled />
        <MenuItem icon={Lock} title="PIN Required" subtitle="Require PIN for transactions" hasToggle isToggled />
        <MenuItem icon={Bell} title="Login Notifications" subtitle="Get notified of new device logins" hasToggle isToggled />
      </div>

      <div className="bg-white mt-6 p-4">
        <div className="mt-3 space-y-3">
          <MenuItem icon={Lock} title="Change PIN" subtitle="Update your security PIN" hasChevron />
          <MenuItem icon={Clock} title="Active Sessions" subtitle="Manage your login sessions" hasChevron />
          <MenuItem icon={LogOut} title="Sign Out All Devices" subtitle="" hasChevron />
        </div>
        
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const NotificationSettings = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Notification Settings" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Push Notifications</h3>
        <MenuItem icon={CreditCard} title="Transaction Alerts" subtitle="Get notified of all transactions" hasToggle isToggled />
        <MenuItem icon={Calendar} title="Goal Milestones" subtitle="Updates on savings goals" hasToggle isToggled />
        <MenuItem icon={Bell} title="Payment Reminders" subtitle="Automated savings reminders" hasToggle isToggled />
        <MenuItem icon={Shield} title="Security Alerts" subtitle="Login and security notifications" hasToggle isToggled />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Email Notifications</h3>
        <MenuItem icon={FileText} title="Account Updates" subtitle="Account summary and reports" hasToggle isToggled />
        <MenuItem icon={Mail} title="Promotional Emails" subtitle="Special offers and tips" hasToggle />
        <MenuItem icon={Bell} title="Newsletter" subtitle="Weekly news and tips" hasToggle />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">SMS Notifications</h3>
        <MenuItem icon={MessageSquare} title="Transaction SMS" subtitle="SMS alerts for transactions" hasToggle isToggled />
        <MenuItem icon={Bell} title="Login Alerts" subtitle="Get notified of account logins" hasToggle />
        <MenuItem icon={MessageSquare} title="Promotional SMS" subtitle="Marketing messages via SMS" hasToggle />
      </div>
    </div>
  );

  const LoginHistory = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Login History" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Current Session" subtitle="iPhone 14 Pro - Akuja, Sep 20, 10:32 PM" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Login Activity</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <Phone size={20} className="text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium">iPhone 14 Pro</p>
                  <p className="text-xs text-gray-500">Akuja, Sep 20, 10:32 PM</p>
                </div>
              </div>
              <ChevronLeft size={18} className="text-gray-400 rotate-180" />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Security Actions</h3>
        <MenuItem icon={LogOut} title="Sign Out All Other Devices" hasChevron />
        
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const HelpCenter = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Help Center" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      
      <div className="p-4">
  <div className="bg-white rounded-lg p-3 flex items-center" style={{border: '6px solid #2563EB', borderRadius: '0.5rem'}}>
          <input 
            type="text" 
            placeholder="Search for help..." 
            className="flex-1 outline-none text-sm"
          />
        </div>
      </div>

      <div className="bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Login Activity</h3>
        <MenuItem icon={HelpCircle} title="Contact Support" subtitle="Get in touch with our team" hasChevron />
        <MenuItem icon={MessageSquare} title="Live Chat" subtitle="Chat with our team" hasChevron />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">FAQs</h3>
        <MenuItem icon={FileText} title="Getting Started" subtitle="9 articles" hasChevron />
        <MenuItem icon={FileText} title="Savings Plans" subtitle="12 articles" hasChevron />
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Security & Privacy</h3>
        <MenuItem icon={Shield} title="" subtitle="14 articles" hasChevron />
        
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const SendFeedback = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Send Feedback" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="We Value Your Feedback" subtitle="Help us improve Benejit by sharing your thoughts" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">What would you like to share?</h3>
        <div className="space-y-3">
          <label className="flex items-center p-3 border rounded-lg cursor-pointer">
            <input type="radio" name="feedback" className="mr-3" />
            <div className="flex items-center">
              <CreditCard size={18} className="text-blue-600 mr-2" />
              <span className="text-sm">Feature Request</span>
            </div>
          </label>
          <label className="flex items-center p-3 border rounded-lg cursor-pointer">
            <input type="radio" name="feedback" className="mr-3" />
            <div className="flex items-center">
              <HelpCircle size={18} className="text-blue-600 mr-2" />
              <span className="text-sm">Report a Problem</span>
            </div>
          </label>
          <label className="flex items-center p-3 border rounded-lg cursor-pointer">
            <input type="radio" name="feedback" className="mr-3" />
            <div className="flex items-center">
              <MessageSquare size={18} className="text-blue-600 mr-2" />
              <span className="text-sm">General Feedback</span>
            </div>
          </label>
        </div>
      </div>

      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">How would you rate Benejit overall?</h3>
        <div className="mt-6">
          <Button>Edit</Button>
        </div>
      </div>
    </div>
  );

  const TermsOfService = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Terms of Service" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Benejit Terms of Service" subtitle="Version 2.1" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Table of Contents</h3>
      </div>
    </div>
  );

  const PrivacyPolicy = () => (
    <div className="min-h-screen w-screen bg-gray-50 overflow-auto">
      <Header title="Privacy Policy" onBack={() => {}} rightAction={() => {}} rightText="Edit" />
      <ProfileCard name="Benejit Privacy Policy" subtitle="Version 2.1" />
      
      <div className="bg-white mt-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Table of Contents</h3>
      </div>
    </div>
  );

  const screens = {
    personal: <PersonalInformation />,
    bank: <LinkedBankAccounts />,
    kyc: <KYCVerification />,
    security: <SecuritySettings />,
    notifications: <NotificationSettings />,
    login: <LoginHistory />,
    help: <HelpCenter />,
    feedback: <SendFeedback />,
    terms: <TermsOfService />,
    privacy: <PrivacyPolicy />
  };

  return (
    <div className="w-screen h-screen bg-white overflow-auto">
      {screens[currentScreen]}
    </div>
  );
};

export default BenejitApp;