import React, { useState } from 'react';
import { ArrowLeft, PiggyBank, CheckCircle, Calendar, TrendingUp, Shield, BarChart3, Plus } from 'lucide-react';

export default function SavingsPlanApp() {
  const [currentPage, setCurrentPage] = useState('overview');
  const [depositType, setDepositType] = useState('daily');
  const [fundingSource, setFundingSource] = useState('');
  const [sourceType, setSourceType] = useState('bank');

  const nunito = "'Nunito Sans', sans-serif";

  const styles = {
  automTitle: { fontFamily: nunito, fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.5%' },
    subText: { fontFamily: nunito, fontWeight: 500, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    numberText: { fontFamily: nunito, fontWeight: 700, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%' },
    labelSmall: { fontFamily: nunito, fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    keyFeaturesHeading: { fontFamily: nunito, fontWeight: 600, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%', verticalAlign: 'middle' },
    featureTitle: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%', verticalAlign: 'middle' },
    featureDesc: { fontFamily: nunito, fontWeight: 400, fontSize: '12px', lineHeight: '140%', letterSpacing: '0.5%', verticalAlign: 'middle' },
    buttonText: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    smallNote: { fontFamily: nunito, fontWeight: 400, fontSize: '12px', lineHeight: '140%', letterSpacing: '0.5%' },
    // Add Funding Source modal specific styles
    modalHeader: { fontFamily: 'Means Web, serif', fontWeight: 400, fontSize: '18px', lineHeight: '140%' , letterSpacing: '0%'},
    sourceTypeLabel: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%' , letterSpacing: '0%'},
    radioOptionTitle: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%' , letterSpacing: '0%'},
    fieldLabel: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%' , letterSpacing: '0%'},
    selectStyle: { fontFamily: nunito, fontWeight: 500, fontSize: '14px', lineHeight: '140%' , letterSpacing: '0%'},
    secureHeading: { fontFamily: nunito, fontWeight: 500, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.2%', verticalAlign: 'middle' },
    secureDesc: { fontFamily: nunito, fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%', verticalAlign: 'middle' },
    addButtonText: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    cancelButtonText: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    cardFieldLabel: { fontFamily: nunito, fontWeight: 600, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
    // Back text in headers (requested spec)
    backText: { fontFamily: nunito, fontWeight: 600, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.5%' },
  };
  const AddFundingSourcePage = () => (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white h-screen overflow-auto">
        {/* Header */}
        <div className="flex items-center px-6 py-5">
          <button onClick={() => setCurrentPage('details')} className="flex items-center" aria-label="Back to details">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Content */}
  <div className="px-8 pb-8">
          {/* Header Title */}
          <div className="pt-8 pb-6 px-4">
            <h1 style={styles.modalHeader} className="text-gray-900">Add Funding Source</h1>
          </div>

          {/* Source Type */}
          <div className="px-4 pb-6 space-y-6">
              <div className="mb-6">
              <label style={styles.sourceTypeLabel} className="block mb-4 text-gray-900">
                Source Type
              </label>

              <div 
                className="flex items-center mb-3 cursor-pointer"
                onClick={() => setSourceType('bank')}
              >
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    checked={sourceType === 'bank'}
                    onChange={() => setSourceType('bank')}
                    className="w-5 h-5 cursor-pointer"
                    style={{
                      accentColor: '#2563eb'
                    }}
                  />
                </div>
                <span className="ml-3 text-gray-900" style={styles.radioOptionTitle}>Bank Account</span>
              </div>

              <div 
                className="flex items-center cursor-pointer"
                onClick={() => setSourceType('card')}
              >
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    checked={sourceType === 'card'}
                    onChange={() => setSourceType('card')}
                    className="w-5 h-5 cursor-pointer"
                    style={{
                      accentColor: '#2563eb'
                    }}
                  />
                </div>
                <span className="ml-3 text-gray-900" style={styles.radioOptionTitle}>Debit/Credit Card</span>
              </div>
            </div>

            {/* Bank Account Form */}
            {sourceType === 'bank' && (
              <div className="space-y-4">
                <div>
                  <label style={styles.fieldLabel} className="block mb-1.5 text-gray-900">Bank Name*</label>
                  <input type="text" placeholder="e.g. Gt Bank" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>

                <div>
                  <label style={styles.fieldLabel} className="block mb-1.5 text-gray-900">Account Number*</label>
                  <input type="text" placeholder="012345678" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>

                <div>
                  <label style={styles.fieldLabel} className="block mb-1.5 text-gray-900">Account Type</label>
                  <div className="relative">
                    <select style={styles.selectStyle} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer">
                      <option>Current</option>
                      <option>Savings</option>
                      <option>Checking</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Card Form */}
            {sourceType === 'card' && (
              <div className="space-y-4">
                <div>
                  <label style={styles.cardFieldLabel} className="block mb-1.5 text-gray-900">Card Issuer*</label>
                  <input type="text" placeholder="e.g. Visa, Mastercard" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>

                <div>
                  <label style={styles.cardFieldLabel} className="block mb-1.5 text-gray-900">Card Number*</label>
                  <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
            )}

              <div className="mt-6 bg-blue-50 rounded-lg p-4 flex items-start">
              <Shield className="w-5 h-5 text-blue-600 mr-2.5 mt-0.5 flex-shrink-0" />
              <div>
                <div className="flex items-center mb-1">
                  <span style={styles.secureHeading} className="text-gray-900">Secure Connection</span>
                </div>
                <p style={styles.secureDesc} className="text-gray-600 leading-relaxed">Your information is encrypted and never stored on our servers.</p>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button onClick={() => setCurrentPage('details')} className="flex-1 px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <span style={styles.cancelButtonText}>Cancel</span>
              </button>
              <button className="flex-1 px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                <span style={styles.addButtonText}>Add Source</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const OverviewPage = () => (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white h-screen overflow-auto">
        {/* Header */}
        <div className="flex items-center px-6 py-5">
          <button onClick={() => setCurrentPage('overview')} className="flex items-center" aria-label="Back to overview">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Main Card */}
        <div className="px-8 py-8">
          <div className="bg-blue-600 rounded-lg p-8 text-white flex flex-col justify-between h-full gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-white bg-opacity-20 p-3 rounded text-blue-600" style={{width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '100%', height: '100%'}}>
                  <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="12" cy="15" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 style={styles.automTitle}>Automated Savings</h2>
                <p style={styles.subText} className="mt-2 text-blue-100">Save effortlessly with smart automation.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
              <div>
                <div style={styles.numberText} className="text-3xl">9.5%</div>
                <div style={styles.labelSmall} className="text-sm text-blue-100 mt-1">Annual Interest Rate</div>
              </div>
              <div className="text-left sm:text-right">
                <div style={styles.numberText} className="text-3xl">$0</div>
                <div style={styles.labelSmall} className="text-sm text-blue-100 mt-1">Setup Fees</div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-6">
            <h3 style={styles.keyFeaturesHeading} className="mb-6 text-gray-900">Key Features</h3>
            
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="bg-green-50 p-3 rounded-full">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 style={styles.featureTitle} className="text-sm text-gray-900">Automatic Deposits</h4>
                  <p style={styles.featureDesc} className="text-sm text-gray-500 mt-2">Set it and forget it - deposits happen automatically to build savings.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 p-3 rounded-full">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 style={styles.featureTitle} className="text-sm text-gray-900">Flexible Frequency</h4>
                  <p style={styles.featureDesc} className="text-xs text-gray-500 mt-1">Choose daily, weekly or monthly deposits that fit your budget.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 p-3 rounded-full">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 style={styles.featureTitle} className="text-sm text-gray-900">High Interest Rate</h4>
                  <p style={styles.featureDesc} className="text-xs text-gray-500 mt-1">Earn 9.5% APY on your automated savings.</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 p-3 rounded-full">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 style={styles.featureTitle} className="text-sm text-gray-900">Secure & Reliable</h4>
                  <p style={styles.featureDesc} className="text-xs text-gray-500 mt-1">Your funds are FDIC-insured with guaranteed deposits every period.</p>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="flex items-start gap-3">
                <div className="bg-orange-50 p-3 rounded-full">
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h4 style={styles.featureTitle} className="text-sm text-gray-900">Growth Tracking</h4>
                  <p style={styles.featureDesc} className="text-xs text-gray-500 mt-1">Watch monthly or saves achievements without logging in.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Create Plan Button */}
          <div className="pt-6">
            <button 
              onClick={() => setCurrentPage('details')}
              style={styles.buttonText}
              className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Plan
            </button>
            <p style={styles.smallNote} className="text-center text-gray-500 mt-4">
              Takes less than 2 minutes to set up
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const DetailsPage = () => (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white h-screen overflow-auto">
        {/* Header */}
        <div className="flex items-center px-6 py-5">
          <button onClick={() => setCurrentPage('overview')} className="flex items-center" aria-label="Back to overview">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
        </div>

  {/* Content */}
  <div className="px-8 py-8 space-y-8">
          {/* Top Card */}
          <div className="bg-blue-600 rounded-lg p-6 text-white flex items-center gap-6">
            <div className="bg-white bg-opacity-20 p-3 rounded text-blue-600" style={{width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '100%', height: '100%'}}>
                <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="15" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div>
                <h2 style={styles.automTitle}>Automated Savings</h2>
                <p style={styles.subText} className="text-blue-100 mt-1">Build wealth with auto deposits</p>
            </div>
          </div>

          {/* Plan Details Section */}
          <div className="mt-4 space-y-6">
            <h3 className="text-base font-semibold text-gray-700">Plan Details</h3>
            
            {/* Plan Name */}
            <div>
              <label className="text-sm text-gray-600 mb-1.5 block">Plan Name*</label>
                <input 
                  type="text" 
                  placeholder="e.g., Emergency Fund, Car Savings"
                  className="w-full px-5 py-4 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>

            {/* Target Amount */}
            <div>
              <label className="text-sm text-gray-600 mb-1.5 block">Target Amount (Optional)</label>
                <input 
                  type="text" 
                  placeholder="10000 euros"
                  className="w-full px-5 py-4 border border-gray-300 rounded-lg text-sm text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>
          </div>

          {/* Automation Settings */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700">Automation Settings</h3>
            
            <label className="text-sm text-gray-600 mb-2 block">Deposit Type*</label>
            
            {/* Radio Options */}
            <div className="flex flex-col gap-4">
              <label className="flex items-center cursor-pointer gap-4">
                <input 
                  type="radio" 
                  name="deposit" 
                  value="daily"
                  checked={depositType === 'daily'}
                  onChange={(e) => setDepositType(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-gray-900">Daily</span>
              </label>

              <label className="flex items-center cursor-pointer gap-4">
                <input 
                  type="radio" 
                  name="deposit" 
                  value="weekly"
                  checked={depositType === 'weekly'}
                  onChange={(e) => setDepositType(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                  <div>
                    <div style={styles.featureTitle} className="text-sm text-gray-900">Weekly</div>
                    <div style={styles.featureDesc} className="text-xs text-gray-500">Every week</div>
                  </div>
              </label>

              <label className="flex items-center cursor-pointer gap-4">
                <input 
                  type="radio" 
                  name="deposit" 
                  value="monthly"
                  checked={depositType === 'monthly'}
                  onChange={(e) => setDepositType(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <div>
                    <div style={styles.featureTitle} className="text-sm text-gray-900">Monthly</div>
                    <div style={styles.featureDesc} className="text-xs text-gray-500">Every month</div>
                </div>
              </label>
            </div>
          </div>

          {/* Funding Source */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">Funding Source</h3>
            
            <div className="flex flex-col gap-4">
              <label className="flex items-center cursor-pointer gap-3">
                <input 
                  type="radio" 
                  name="funding" 
                  value="main"
                  checked={fundingSource === 'main'}
                  onChange={(e) => setFundingSource(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <div>
                    <div style={styles.featureTitle} className="text-sm text-gray-900">Main Wallet</div>
                    <div style={styles.featureDesc} className="text-xs text-gray-500">Savings Acc - Available: $5,345</div>
                </div>
              </label>

              <label className="flex items-center cursor-pointer gap-3">
                <input 
                  type="radio" 
                  name="funding" 
                  value="personal"
                  checked={fundingSource === 'personal'}
                  onChange={(e) => setFundingSource(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <div>
                    <div style={styles.featureTitle} className="text-sm text-gray-900">Personal Savings</div>
                    <div style={styles.featureDesc} className="text-xs text-gray-500">Card ending with ****8123</div>
                </div>
              </label>

              <button 
                onClick={() => setCurrentPage('addSource')}
                className="flex items-center text-sm text-blue-600 mt-3"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Source
              </button>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="bg-green-50 p-4 rounded-lg flex items-start gap-4">
            <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900">Annual Interest Rate</div>
              <div className="text-lg font-bold text-green-600">9.5% APY</div>
              <div className="text-xs text-gray-600 mt-1">Earn interest on your savings</div>
            </div>
          </div>

          {/* Continue Button */}
          <div>
            <button className="w-full bg-blue-600 text-white font-medium py-4 rounded-lg hover:bg-blue-700 transition-colors">
              Continue
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Your first deposit will be processed on the selected day
            </p>
          </div>
        </div>
      </div>
      
      {/* Add Funding Source Page handled at top-level via currentPage */}
    </div>
  );

  if (currentPage === 'overview') return <OverviewPage />;
  if (currentPage === 'details') return <DetailsPage />;
  if (currentPage === 'addSource') return <AddFundingSourcePage />;
  return <OverviewPage />;
}