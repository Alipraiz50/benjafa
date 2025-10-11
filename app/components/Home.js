"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { Home, FileText, Wallet, User, Plus, ArrowUpRight, ArrowDownLeft, MoreHorizontal, Eye, ChevronLeft, ChevronRight, Calendar, Target, Lock, Plane, MoreVertical, Settings, Landmark, PiggyBank, X } from 'lucide-react';
import AutomatedSavingsScreen from '../../automated';
import { CreditCard, PieChart } from 'lucide-react';

import BenejitApp from '@/settings';
import WithdrawalDatePicker from './WithdrawalDatePicker';

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [showQuickAction, setShowQuickAction] = useState(false);
  const [showAutomatedSavings, setShowAutomatedSavings] = useState(false);
  const [showGoalSavings, setShowGoalSavings] = useState(false);
  const [showSmartLock, setShowSmartLock] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settingsScreen, setSettingsScreen] = useState('personal');

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {activePage === 'home' && <HomePage />}
      {activePage === 'plans' && <PlansPage />}
      {activePage === 'wallet' && <WalletPage />}
  {activePage === 'account' && <AccountPage openSettings={(screen) => { setSettingsScreen(screen); setShowSettings(true); }} />}
      
  <BottomNav activePage={activePage} setActivePage={setActivePage} onCreateClick={() => setShowQuickAction(true)} hidden={showSmartLock} />
      
      {/* Quick Action Modal */}
      {showQuickAction && (
        <QuickActionModal 
          onClose={() => setShowQuickAction(false)} 
          onOpenAutomated={() => { setShowQuickAction(false); setShowAutomatedSavings(true); }}
          onOpenGoalSavings={() => { setShowQuickAction(false); setShowGoalSavings(true); }}
          onOpenLocked={() => { setShowQuickAction(false); setShowSmartLock(true); }}
        />
      )}

      {/* Automated Savings Screen (full screen overlay) */}
      {showAutomatedSavings && (
        <div className="fixed inset-0 z-50 bg-white">
          <AutomatedSavingsScreen />
          <button onClick={() => setShowAutomatedSavings(false)} aria-label="Back from automated savings" className="fixed top-4 left-4 p-2 rounded-full bg-white shadow">
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      )}

      {/* Goal Savings Screen (full screen overlay) */}
      {showGoalSavings && (
        <div className="fixed inset-0 z-50 bg-white">
          <GoalSavingsApp onClose={() => setShowGoalSavings(false)} />
        </div>
      )}

      {/* SmartLock Screen (full screen overlay) */}
      {showSmartLock && (
        <div className="fixed inset-0 z-50 bg-white">
          <SmartLockApp onClose={() => setShowSmartLock(false)} />
        </div>
      )}

      {/* Settings modal from settings.js */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-white">
          <BenejitApp initialScreen={settingsScreen} />
          <button onClick={() => setShowSettings(false)} aria-label="Back from settings" className="fixed top-4 left-4 p-2 rounded-full bg-white shadow">
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      )}
    </div>
  );
};

const QuickActionModal = ({ onClose, onOpenAutomated, onOpenGoalSavings, onOpenLocked }) => {
  return (
    <>
      {/* Backdrop: transparent blurred so underlying page is visible */}
      <div 
        className="fixed inset-0 z-40 backdrop-blur-sm bg-white/10"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 z-50 max-w-md mx-auto">
        <div className="bg-white rounded-t-3xl p-6 pb-8">
          {/* Header with wifey.png icon and close button */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent rounded-xl flex items-center justify-center overflow-hidden">
                <Image src="/wifey.png" alt="icon" width={40} height={40} className="object-cover" />
              </div>
              <div>
                <h2 className="text-xl text-gray-900 mb-0" style={{
                  fontFamily: 'Means Web, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '18px',
                  lineHeight: '140%',
                  letterSpacing: '0%'
                }}>Quick Action</h2>
              </div>
            </div>

            {/* Back button */}
            <button onClick={onClose} aria-label="Back" className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500">
              <ChevronLeft className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Action Items */}
          <div className="space-y-3">
            <QuickActionItem
              icon={
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
              }
              title="Automated Savings"
              subtitle="Save regularly with auto-deposits"
              titleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                lineHeight: '140%',
                letterSpacing: '0.2%'
              }}
              subtitleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0%'
              }}
              onClick={onOpenAutomated}
            />

            <QuickActionItem
              icon={
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-green-600" />
                </div>
              }
              title="Flexible Wallet"
              subtitle="Save and withdraw anytime"
              titleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                lineHeight: '140%',
                letterSpacing: '0.2%'
              }}
              subtitleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0%'
              }}
            />

            <QuickActionItem
              icon={
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
              }
              title="Goal Savings"
              subtitle="Save towards a specific target"
              titleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                lineHeight: '140%',
                letterSpacing: '0.2%'
              }}
              subtitleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0%'
              }}
              onClick={onOpenGoalSavings}
            />

            <QuickActionItem
              icon={
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Lock className="w-5 h-5 text-orange-600" />
                </div>
              }
              title="Locked Savings"
              subtitle="High interest fixed term"
              titleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                lineHeight: '140%',
                letterSpacing: '0.2%'
              }}
              subtitleStyle={{
                fontFamily: 'Nunito Sans, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0%'
              }}
              onClick={onOpenLocked}
            />
          </div>
        </div>
      </div>
    </>
  );
};

const QuickActionItem = ({ icon, title, subtitle, titleStyle, subtitleStyle, onClick }) => (
  <button onClick={onClick} className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
    {icon}
    <div className="flex-1 text-left">
      <h3 className="text-gray-900 font-medium mb-1" style={{
        ...{ fontFamily: '"Nunito Sans", sans-serif', fontWeight: 600, fontSize: '16px', lineHeight: '140%', letterSpacing: '0%' },
        ...titleStyle
      }}>{title}</h3>
      <p className="text-gray-500 text-sm" style={{
        ...{ fontFamily: '"Nunito Sans", sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '140%', letterSpacing: '0%' },
        ...subtitleStyle
      }}>{subtitle}</p>
    </div>
  </button>
);

const HomePage = () => {
  return (
    <div className="p-4 w-full">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-xl text-gray-900" style={{fontFamily: '"Means Web", sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '18px', lineHeight: '140%', letterSpacing: '-0.02em'}}>
            Hello Dammy
          </h1>
          <p className="text-sm text-gray-500" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '140%', letterSpacing: '-0.02em'}}>
            You&apos;re off to a great start. Keep it going <span style={{fontFamily: '"Golos Text", serif', fontWeight: 400, fontStyle: 'normal', fontSize: '14px', lineHeight: '140%', letterSpacing: '-0.02em'}}>👏</span>
          </p>
        </div>
        <button className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden">
          <Image src="/12.png" alt="help" width={32} height={32} className="object-cover" />
        </button>
      </div>

      {/* Total Savings Card */}
      <div className="bg-blue-600 rounded-2xl p-5 mb-6 relative">
        <div className="flex justify-between items-start mb-3">
          <span className="text-white text-sm" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '14px', lineHeight: '140%', letterSpacing: '0.005em'}}>Total Savings</span>
          <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center overflow-hidden">
            <Image src="/13.png" alt="eye" width={28} height={28} className="object-contain" />
          </button>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-white text-3xl font-bold" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontStyle: 'normal', fontSize: '20px', lineHeight: '140%', letterSpacing: '0.005em'}}>$245,680</h2>
          <Eye className="w-5 h-5 text-white" />
        </div>
  <p className="text-blue-100 text-sm" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '12px', lineHeight: '140%', letterSpacing: '0.005em'}}>Interest Earned:$4,000</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
  <h3 className="text-sm font-medium text-gray-900 mb-3" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '12px', lineHeight: '140%', letterSpacing: '0.005em'}}>Quick actions</h3>
        <div className="bg-white rounded-xl p-1 shadow-sm">
          <div className="flex gap-2">
          <button className="flex-1 bg-transparent rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}>Top Up</span>
          </button>
          <button className="flex-1 bg-transparent rounded-lg p-4 flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}>Withdraw</span>
          </button>
        </div>
        </div>
      </div>

      {/* Active Plans */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 600, fontStyle: 'normal', fontSize: '16px', lineHeight: '140%', letterSpacing: '0em'}}>Active Plans</h3>
          <div className="flex gap-2">
            <button className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        
  <div className="bg-green-50 rounded-xl p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h4 className="font-semibold text-gray-900">Vacation Fund</h4>
              <p className="text-xs text-gray-500">Flexible Wallet</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Interest Rate</p>
              <p className="font-semibold text-gray-900">8.5%</p>
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-900">$7,500</span>
            <span className="text-sm text-gray-500">$15,000</span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-2 mb-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '50%' }}></div>
          </div>
          <p className="text-xs text-gray-600">50% Complete</p>
        </div>

        {/* Three Dots Indicator */}
        <div className="flex justify-center gap-1 mt-3">
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
      </div>

     {/* Recent Activity */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 600, fontStyle: 'normal', fontSize: '16px', lineHeight: '140%', letterSpacing: '0em'}}>Recent Activity</h3>
          <button className="text-sm text-gray-500" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontStyle: 'normal', fontSize: '14px', lineHeight: '140%', letterSpacing: '0%'}}>View all</button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center overflow-hidden">
              <Image src="/70.png" alt="deposit" width={24} height={24} className="object-contain" />
            </div>
            <div className="flex-1">
              <p className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px', margin: 0}}>Deposit</p>
              <p className="text-gray-500" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontSize: '12px', margin: 0}}>Emergency Fund</p>
            </div>
            <span className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px'}}>+$23,000</span>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <span className="text-lg">📊</span>
            </div>
            <div className="flex-1">
              <p className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px', margin: 0}}>Interest</p>
              <p className="text-gray-500" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontSize: '12px', margin: 0}}>Auto Savings</p>
            </div>
            <span className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px'}}>+$23,000</span>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center overflow-hidden">
              <Image src="/70.png" alt="withdrawal" width={24} height={24} className="object-contain" />
            </div>
            <div className="flex-1">
              <p className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px', margin: 0}}>Withdrawal</p>
              <p className="text-gray-500" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontSize: '12px', margin: 0}}>Flexible Wallet</p>
            </div>
            <span className="text-gray-900" style={{fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px'}}>-$23,000</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PlansPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const savingsCards = [
    {
      icon: Home,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      title: 'House Down Payment',
      subtitle: 'Locked Savings',
      current: '$7,500',
      target: '$15,000',
      progress: 50,
      apy: '8.5%',
      status: 'Active',
      statusColor: 'text-blue-600',
      statusBg: 'bg-blue-50',
      matureDate: 'Matures: Dec 2024',
      matureColor: 'text-orange-600',
      dotsColor: 'text-orange-600'
    },
    {
      icon: Wallet,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      title: 'Monthly Auto Save',
      subtitle: 'Automated Savings',
      current: '$7,520',
      target: '$15,000',
      progress: 50,
      apy: '8.5%',
      status: 'Active',
      statusColor: 'text-blue-600',
      statusBg: 'bg-blue-50',
      nextDeposit: 'Next deposit: Jan 15, 2024',
      nextDepositColor: 'text-blue-600',
      dotsColor: 'text-blue-600'
    },
    {
      icon: Plane,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      title: 'Vacation Fund',
      subtitle: 'Flexible Savings',
      current: '$7,500',
      target: '$15,000',
      progress: 80,
      apy: '8.5%',
      status: 'Active',
      statusColor: 'text-blue-600',
      statusBg: 'bg-blue-50',
      dotsColor: 'text-green-600'
    }
  ];

  const renderPlanCard = (icon, title, subtitle, status, progress, currentAmount, targetAmount, apy, iconBg, progressColor, maturityDate, nextDeposit) => (
    <>
      <div className="bg-white rounded-xl p-4 shadow-sm relative">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 ${iconBg} rounded-full flex items-center justify-center text-xl`}>
            {icon}
          </div>
          <div>
            <h4 className="text-gray-900" style={{fontFamily: 'Nunito Sans, sans-serif', fontWeight: 600, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}>{title}</h4>
            <p className="text-xs text-gray-500" style={{fontFamily: 'Nunito Sans, sans-serif'}}>{subtitle}</p>
          </div>
        </div>
        <span className={`px-3 py-1 ${status === 'Active' ? 'bg-green-50' : status === 'Completed' ? 'bg-blue-50' : 'bg-blue-50'} rounded-full text-xs font-medium`} style={{color: '#1A1A1AB2'}}>{status}</span>
      </div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-900" style={{fontFamily: 'Nunito Sans, sans-serif'}}>{currentAmount}</span>
        <span className="text-sm text-gray-500" style={{fontFamily: 'Nunito Sans, sans-serif'}}>{targetAmount}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div className={`${progressColor} h-2 rounded-full`} style={{ width: `${progress}%` }}></div>
      </div>
      <div className="flex justify-between items-center mb-3">
        <p className="text-xs text-gray-600" style={{fontFamily: 'Nunito Sans, sans-serif'}}>{progress}% Complete</p>
        <p className="text-xs text-gray-600" style={{fontFamily: 'Nunito Sans, sans-serif'}}>{apy} APY</p>
      </div>
      {/* Replaced textual "View Details" with compact three-icon action */}
      {/* actions removed per request */}
      {maturityDate && (
        <p className="text-center text-xs text-red-500 mt-2" style={{fontFamily: 'Nunito Sans, sans-serif'}}>Matures: {maturityDate}</p>
      )}
      {nextDeposit && (
        <p className="text-center text-xs text-blue-600 mt-2" style={{fontFamily: 'Nunito Sans, sans-serif'}}>Next deposit: {nextDeposit}</p>
      )}
      <button className="absolute right-4 top-4">
        <MoreHorizontal className="w-5 h-5 text-gray-400" />
      </button>
      </div>

      {/* View Details row under each plan card */}
      <div className="bg-white rounded-xl p-3 shadow-sm flex items-center justify-between mt-3">
        <button className="text-gray-700 text-sm font-medium text-left">View Details</button>
        <button aria-label="more" className="text-gray-500">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
    </>
  );

  // actions removed per request

  return (
    <div className="p-4 w-full">
      <h1 className="text-xl font-semibold text-gray-900 mb-4" style={{fontFamily: 'Means Web, sans-serif', fontWeight: 400, fontStyle: 'normal', fontSize: '18px', lineHeight: '140%', letterSpacing: '-0.02em', verticalAlign: 'middle'}}>Plans</h1>
      
      {/* Total Savings Card */}
      <div className="bg-blue-600 rounded-2xl p-5 mb-4 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-sm mb-6" style={{fontFamily: 'Nunito Sans, sans-serif', fontWeight: 700, fontSize: '12px', lineHeight: '140%'}}>Total Savings</p>
          <h2 className="text-white" style={{fontFamily: 'Nunito Sans', fontWeight: 700, fontSize: '20px', lineHeight: '140%', letterSpacing: '0.005em'}}>$245,680</h2>
        </div>
      </div>

      {/* Three Dots Indicator */}
      <div className="flex justify-center gap-1 mb-4">
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 ${activeFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} rounded-full text-sm font-medium whitespace-nowrap`} 
          style={{fontFamily: 'Nunito Sans, sans-serif', fontWeight: activeFilter === 'all' ? 600 : 500, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}
        >
          All
        </button>
        <button 
          onClick={() => setActiveFilter('automated')}
          className={`px-4 py-2 ${activeFilter === 'automated' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} rounded-full text-sm font-medium whitespace-nowrap`} 
          style={{fontFamily: 'Nunito Sans', fontWeight: activeFilter === 'automated' ? 600 : 500, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}
        >
          Automated
        </button>
        <button 
          onClick={() => setActiveFilter('flexible')}
          className={`px-4 py-2 ${activeFilter === 'flexible' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} rounded-full text-sm font-medium whitespace-nowrap`} 
          style={{fontFamily: 'Nunito Sans', fontWeight: activeFilter === 'flexible' ? 600 : 500, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}
        >
          Flexible
        </button>
        <button 
          onClick={() => setActiveFilter('goals')}
          className={`px-4 py-2 ${activeFilter === 'goals' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} rounded-full text-sm font-medium whitespace-nowrap`} 
          style={{fontFamily: 'Nunito Sans', fontWeight: activeFilter === 'goals' ? 600 : 500, fontSize: '16px', lineHeight: '140%', letterSpacing: '0.005em'}}
        >
          Goals
        </button>
      </div>

      {/* Plans List */}
      <div className="space-y-4">
        {activeFilter === 'all' && (
          <>
            {/* (Monthly Auto Save cards removed per request) */}

            {/* Replaced Monthly Auto Save containers with Goal items from Goals tab */}
            {renderPlanCard(<Image src="/Target.png" alt="emergency" width={24} height={24} className="object-contain" />, 'Emergency Fund', 'Goal Savings', 'Active', 50, '$7,500', '$15,000', '8.5%', 'bg-purple-100', 'bg-purple-500')}

            {/* removed duplicate View Details container - per-card actions are shown inside each card */}

            {renderPlanCard(<Image src="/Target.png" alt="car" width={24} height={24} className="object-contain" />, 'Car Fund', 'Goal Savings', 'Completed', 100, '$7,500', '$15,000', '8.5%', 'bg-purple-100', 'bg-purple-500')}

            {/* Inserted savings cards mapping from provided SavingsDashboard (moved below existing cards) */}
            {savingsCards.map((card, idx) => (
              <div key={`savings-${idx}`}>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-start gap-3">
                    <div className={`${card.iconBg} p-2.5 rounded-lg`}>
                      <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-base">{card.title}</h3>
                      <p className="text-gray-500 text-sm mt-0.5">{card.subtitle}</p>
                    </div>
                  </div>
                  <span className={`${card.statusBg} ${card.statusColor} text-xs font-medium px-2.5 py-1 rounded-md`}>{card.status}</span>
                </div>

                <div className="flex items-end justify-between mb-3">
                  <span className="text-gray-600 text-base">{card.current}</span>
                  <span className="text-gray-900 font-medium text-base">{card.target}</span>
                </div>

                <div className="mb-4">
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${card.progress}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <span className="text-gray-600 text-sm">{card.progress}% Complete</span>
                  <span className="text-gray-900 text-sm font-medium">{card.apy} APY</span>
                </div>

                    {/* actions removed per request */}

                {card.matureDate && (
                  <div className="text-center mt-3 pt-3 border-t border-gray-100">
                    <p className={`text-sm ${card.matureColor}`}>{card.matureDate}</p>
                  </div>
                )}
                {card.nextDeposit && (
                  <div className="text-center mt-3 pt-3 border-t border-gray-100">
                    <p className={`text-sm ${card.nextDepositColor}`}>{card.nextDeposit}</p>
                  </div>
                )}
                </div>

                {/* View Details row for mapped card */}
                <div className="bg-white rounded-xl p-3 shadow-sm flex items-center justify-between mt-3">
                  <button className="text-gray-700 text-sm font-medium text-left">View Details</button>
                  <button aria-label="more" className="text-gray-500">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {activeFilter === 'automated' && (
          <>
            {renderPlanCard(<Image src="/Calendar.png" alt="calendar" width={24} height={24} className="object-contain" />, 'Monthly Auto Save', 'Automated Savings', 'Active', 60, '$7,500', '$15,000', '8.5%', 'bg-blue-100', 'bg-blue-500')}
            
            {/* removed duplicate View Details container in Automated tab */}

            <p className="text-center text-sm text-gray-500 mt-2" style={{fontFamily: 'Nunito Sans, sans-serif'}}>Next deposit: Jan 15, 2024</p>

            {renderPlanCard(<Image src="/Calendar.png" alt="calendar" width={24} height={24} className="object-contain" />, 'Monthly Auto Save', 'Automated Savings', 'Completed', 100, '$7,500', '$15,000', '8.5%', 'bg-blue-100', 'bg-blue-500')}
          </>
        )}

        {activeFilter === 'flexible' && (
          <>
            {renderPlanCard(<Image src="/90.png" alt="groceries" width={24} height={24} className="object-contain" />, 'Groceries Fund', 'Flexible Savings', 'Completed', 100, '$7,500', '$15,000', '8.5%', 'bg-green-100', 'bg-green-500')}
            
            {/* removed duplicate View Details container in Flexible tab */}

            {renderPlanCard(<Image src="/90.png" alt="vacation" width={24} height={24} className="object-contain" />, 'Vacation Fund', 'Flexible Savings', 'Active', 50, '$7,500', '$15,000', '8.5%', 'bg-green-100', 'bg-green-500')}
          </>
        )}

        {activeFilter === 'goals' && (
          <>
            {renderPlanCard(<Image src="/Target.png" alt="emergency" width={24} height={24} className="object-contain" />, 'Emergency Fund', 'Goal Savings', 'Active', 50, '$7,500', '$15,000', '8.5%', 'bg-purple-100', 'bg-purple-500')}
            
            {/* removed duplicate View Details container in Goals tab */}

            {renderPlanCard(<Image src="/Target.png" alt="car" width={24} height={24} className="object-contain" />, 'Car Fund', 'Goal Savings', 'Completed', 100, '$7,500', '$15,000', '8.5%', 'bg-purple-100', 'bg-purple-500')}
          </>
        )}
      </div>
    </div>
  );
};

const WalletPage = () => {
  return (
    <div className="p-4 w-full" style={{ fontFamily: '"Nunito Sans", sans-serif' }}>
      <h1 className="text-xl mb-4" style={{
        fontFamily: 'Means Web, sans-serif',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: '18px',
        lineHeight: '140%',
        letterSpacing: '-2%',
        verticalAlign: 'middle',
        marginBottom: '1rem',
        color: '#1A1A1A'
      }}>Wallet</h1>
      
      {/* Balance Card */}
      <div className="bg-blue-600 rounded-2xl p-5 mb-4 relative">
        <div className="flex justify-between items-start mb-3">
          <span className="text-white text-sm" style={{
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 500,
            fontStyle: 'normal',
            fontSize: '14px',
            lineHeight: '140%',
            letterSpacing: '0.5%'
          }}>Total Balance</span>
          <button className="w-8 h-8 bg-white rounded-lg flex items-center justify-center overflow-hidden">
            <Image src="/13.png" alt="eye" width={28} height={28} className="object-contain" />
          </button>
        </div>
        <h2 className="text-white text-3xl font-bold mb-4" style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 700,
          fontStyle: 'normal',
          fontSize: '20px',
          lineHeight: '140%',
          letterSpacing: '0.5%'
        }}>$245,680</h2>
        <div className="flex justify-between">
          <div>
            <p className="text-blue-100 text-xs mb-1" style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 500,
              fontStyle: 'normal',
              fontSize: '14px',
              lineHeight: '140%',
              letterSpacing: '0.5%'
            }}>Available</p>
            <p className="text-white text-lg font-semibold" style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 700,
              fontStyle: 'normal',
              fontSize: '14px',
              lineHeight: '140%',
              letterSpacing: '0.5%'
            }}>$4,600</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-xs mb-1" style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 500,
              fontStyle: 'normal',
              fontSize: '14px',
              lineHeight: '140%',
              letterSpacing: '0.5%'
            }}>In Savings</p>
            <p className="text-white text-lg font-semibold" style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 700,
              fontStyle: 'normal',
              fontSize: '14px',
              lineHeight: '140%',
              letterSpacing: '0.5%'
            }}>$4,000</p>
          </div>
        </div>
      </div>

      {/* Quick Actions - unified container */}
      <div className="mb-6">
        <div className="bg-white rounded-xl p-1 shadow-sm">
          <div className="flex gap-2 p-1">
            <button className="flex-1 bg-transparent rounded-lg p-4 flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-900" style={{
                fontFamily: '"Nunito Sans", sans-serif',
                fontWeight: 500,
                fontStyle: 'normal',
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0.5%'
              }}>Top Up</span>
            </button>
            <button className="flex-1 bg-transparent rounded-lg p-4 flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-900" style={{
                fontFamily: '"Nunito Sans", sans-serif',
                fontWeight: 500,
                fontStyle: 'normal',
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0.5%'
              }}>Withdraw</span>
            </button>
            <button className="flex-1 bg-transparent rounded-lg p-4 flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                <MoreHorizontal className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-900" style={{
                fontFamily: '"Nunito Sans", sans-serif',
                fontWeight: 500,
                fontStyle: 'normal',
                fontSize: '14px',
                lineHeight: '140%',
                letterSpacing: '0.5%'
              }}>More</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium text-gray-900" style={{
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 700,
            fontStyle: 'normal',
            fontSize: '14px',
            lineHeight: '140%',
            letterSpacing: '0.5%'
          }}>Recent Transaction</h3>
          <button className="text-sm" style={{
            color: '#1A1A1A',
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 500,
            fontStyle: 'normal',
            fontSize: '14px',
            lineHeight: '140%',
            letterSpacing: '0%'
          }}>View all</button>
        </div>
        <div className="space-y-3">
          <TransactionItem 
            icon={<Image src="/70.png" alt="deposit" width={24} height={24} className="object-contain" />} 
            title="Deposit" 
            subtitle="Emergency Fund" 
            amount="+$23,000" 
          />
          <TransactionItem 
            icon={<Image src="/70.png" alt="deposit" width={24} height={24} className="object-contain" />} 
            title="Deposit" 
            subtitle="Emergency Fund" 
            amount="+$23,000" 
          />
          <TransactionItem 
            icon="📊" 
            title="Interest" 
            subtitle="Auto Savings" 
            amount="+$23,000" 
          />
          <TransactionItem 
            icon={<Image src="/70.png" alt="withdrawal" width={24} height={24} className="object-contain" />} 
            title="Withdrawal" 
            subtitle="Flexible Wallet" 
            amount="-$23,000" 
          />
        </div>
      </div>
    </div>
  );
};

const AccountPage = ({ openSettings }) => {
  return (
    <div className="p-4 w-full">
      <h1 className="mb-4" style={{
        fontFamily: 'Means Web, sans-serif',
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: '18px',
        lineHeight: '140%',
        letterSpacing: '-2%',
        verticalAlign: 'middle',
        color: '#1A1A1A'
      }}>Account</h1>
      
      {/* User Profile Card */}
      <div className="bg-blue-600 rounded-2xl p-5 mb-6">
        <h2 style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 700,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0px',
          verticalAlign: 'middle',
          color: '#FFFFFF',
          marginBottom: '0.25rem'
        }}>Sarah Johnson</h2>
        <p style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 400,
          fontStyle: 'normal',
          fontSize: '14px',
          lineHeight: '140%',
          letterSpacing: '0px',
          verticalAlign: 'middle',
          color: '#BFDBFE',
          margin: 0
        }}>📧 sarah.johnson@email.com</p>
        <p style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 400,
          fontStyle: 'normal',
          fontSize: '12px',
          lineHeight: '140%',
          letterSpacing: '0px',
          verticalAlign: 'middle',
          color: '#BFDBFE',
          marginTop: '0.25rem'
        }}>📅 Member since January 2023</p>
      </div>

      {/* Account Information */}
      <div className="mb-6">
        <h3 style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 600,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0.2%',
          verticalAlign: 'middle',
          color: '#1A1A1A',
          marginBottom: '0.75rem'
        }}>Account Information</h3>
        <div className="space-y-2">
          <MenuItem onClick={() => openSettings && openSettings('personal')} icon={<User className="w-5 h-5 text-blue-600" />} title="Personal Information" subtitle="Name, email, phone number" />
          <MenuItem onClick={() => openSettings && openSettings('bank')} icon={<Image src="/bank.png" alt="bank" width={20} height={20} className="object-contain" />} title="Linked Bank Accounts" subtitle="2 accounts connected" />
          <MenuItem onClick={() => openSettings && openSettings('kyc')} icon={<Image src="/shield.png" alt="kyc" width={20} height={20} className="object-contain" />} title="KYC Verification" subtitle="Saved" />
        </div>
      </div>

      {/* Security */}
      <div className="mb-6">
        <h3 style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 600,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0.2%',
          verticalAlign: 'middle',
          color: '#1A1A1A',
          marginBottom: '0.75rem'
        }}>Security</h3>
        <div className="space-y-2">
          <MenuItem onClick={() => openSettings && openSettings('security')} icon={<Image src="/lock.png" alt="lock" width={20} height={20} className="object-contain" />} title="Security Settings" subtitle="PIN, biometrics, 2FA" />
          <MenuItem onClick={() => openSettings && openSettings('notifications')} icon={<Image src="/bell.png" alt="bell" width={20} height={20} className="object-contain" />} title="Notifications" subtitle="Push, email, SMS preferences" />
        </div>
      </div>

      {/* Support */}
      <div className="mb-6">
        <h3 style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 600,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0.2%',
          verticalAlign: 'middle',
          color: '#1A1A1A',
          marginBottom: '0.75rem'
        }}>Support</h3>
        <div className="space-y-2">
          <MenuItem 
            onClick={() => openSettings && openSettings('help')}
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 16v-4m0-4h.01"/>
              </svg>
            } 
            title="Help Center" 
            subtitle="FAQs and guides" 
          />
          <MenuItem 
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            } 
            title="Contact Support" 
            subtitle="Get help from our team" 
          />
          <MenuItem 
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/>
              </svg>
            } 
            onClick={() => openSettings && openSettings('feedback')}
            title="Send Feedback" 
            subtitle="Help us improve" 
          />
        </div>
      </div>

      {/* Legal */}
      <div>
        <h3 style={{
          fontFamily: '"Nunito Sans", sans-serif',
          fontWeight: 600,
          fontStyle: 'normal',
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0.2%',
          verticalAlign: 'middle',
          color: '#1A1A1A',
          marginBottom: '0.75rem'
        }}>Legal</h3>
        <div className="space-y-2">
          <MenuItem 
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            } 
            onClick={() => openSettings && openSettings('terms')}
            title="Terms of Service" 
            subtitle="App terms and conditions" 
          />
          <MenuItem 
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            } 
            onClick={() => openSettings && openSettings('privacy')}
            title="Privacy Policy" 
            subtitle="How we protect your data" 
          />
          <MenuItem 
            icon={
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01"/>
              </svg>
            } 
            title="About" 
            subtitle="Version 1.0" 
          />
        </div>
      </div>
      </div>
  );
};

const ActivityItem = ({ icon, title, subtitle, time }) => (
  <div className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm">
    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
      <span>{icon}</span>
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
    <span className="text-xs text-gray-400">{time}</span>
  </div>
);

const TransactionItem = ({ icon, title, subtitle, amount }) => (
  <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm" style={{ fontFamily: '"Nunito Sans", sans-serif' }}>
    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center overflow-hidden">
      {/* icon can be an element (Image) or a string/emoji */}
      {typeof icon === 'string' ? <span>{icon}</span> : icon}
    </div>
    <div className="flex-1">
      <p style={{ fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px', margin: 0, color: '#131313' }}>{title}</p>
      <p style={{ fontFamily: '"Nunito Sans", sans-serif', fontWeight: 500, fontSize: '12px', margin: 0, color: '#6B7280' }}>{subtitle}</p>
    </div>
    <span style={{ fontFamily: '"Nunito Sans", sans-serif', fontWeight: 700, fontSize: '14px', color: '#131313' }}>{amount}</span>
  </div>
);

const MenuItem = ({ icon, title, subtitle, onClick }) => (
  <button onClick={onClick} className="w-full text-left">
    <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
      <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1">
        <p style={{
          fontFamily: '\"Nunito Sans\", sans-serif',
          fontWeight: 500,
          fontSize: '16px',
          lineHeight: '140%',
          letterSpacing: '0.2%',
          margin: 0,
          color: '#111827'
        }}>{title}</p>
        <p style={{
          fontFamily: '\"Nunito Sans\", sans-serif',
          fontWeight: 400,
          fontSize: '14px',
          lineHeight: '140%',
          letterSpacing: '0%',
          margin: 0,
          color: '#6B7280'
        }}>{subtitle}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </div>
  </button>
);

const BottomNav = ({ activePage, setActivePage, onCreateClick, hidden }) => {
  if (hidden) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 max-w-md mx-auto">
      <div className="flex items-center justify-around relative" style={{ paddingTop: 8 }}>
        <NavItem 
          icon={<Home className="w-6 h-6" />} 
          label="Home" 
          active={activePage === 'home'}
          onClick={() => setActivePage('home')}
        />
        <NavItem 
          icon={<FileText className="w-6 h-6" />} 
          label="Plans" 
          active={activePage === 'plans'}
          onClick={() => setActivePage('plans')}
        />
        
  <div className="absolute left-1/2 transform -translate-x-1/2" style={{ top: '-56px', zIndex: 60 }}>
      <button
        onClick={onCreateClick}
        aria-label="Create"
        className="flex flex-col items-center justify-center gap-1.5"
        style={{
          width: 70,
          height: 93,
          background: '#0066CC',
          border: 'none',
          borderRadius: 35,
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 102, 204, 0.3)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#0052A3';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 102, 204, 0.4)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#0066CC';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 102, 204, 0.3)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 102, 204, 0.3)';
        }}
        onMouseUp={(e) => {
          // restore hover state if still hovered
          const hovered = e.currentTarget.matches(':hover');
          if (hovered) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 102, 204, 0.4)';
          } else {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 102, 204, 0.3)';
          }
        }}
      >
        <div style={{ color: '#fff', fontSize: 28, fontWeight: 300, lineHeight: 1, marginTop: 4 }}>+</div>
        <span style={{ color: '#fff', fontSize: 13, fontWeight: 400, letterSpacing: -0.2, marginTop: 4 }}>Create</span>
      </button>
    </div>
        
        <NavItem 
          icon={<Wallet className="w-6 h-6" />} 
          label="Wallet" 
          active={activePage === 'wallet'}
          onClick={() => setActivePage('wallet')}
        />
        <NavItem 
          icon={<User className="w-6 h-6" />} 
          label="Account" 
          active={activePage === 'account'}
          onClick={() => setActivePage('account')}
        />
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center gap-1 py-2 min-w-[60px]"
  >
    <div className={active ? 'text-blue-600' : 'text-gray-400'}>
      {icon}
    </div>
    <span className={`text-xs ${active ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>
      {label}
    </span>
  </button>
);

// GoalSavingsApp component (inserted from user-provided UI)
const GoalSavingsApp = ({ onClose }) => {
  const [activeModal, setActiveModal] = useState(null);
  const [instantSaveAmount, setInstantSaveAmount] = useState('15,000');
  const [withdrawAmount, setWithdrawAmount] = useState('15,000');

  const openModal = (modal) => setActiveModal(modal);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-auto">
      <div className="w-screen h-screen bg-white rounded-none overflow-auto relative">
        
        {/* Main Screen */}
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-center gap-3">
            <button onClick={onClose} className="flex items-center">
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-xl font-semibold text-gray-800">Goal Savings</h1>
          </div>

          {/* Balance Card */}
          <div className="px-6 mb-6">
            <div className="bg-blue-600 rounded-2xl p-6 relative overflow-hidden">
              {/* Decorative icons in background */}
              <div className="absolute top-4 right-4 opacity-20">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 border-4 border-blue-400 rounded-lg"></div>
                  <div className="w-8 h-8 border-4 border-blue-400 rounded-full"></div>
                </div>
              </div>
              <div className="absolute top-12 left-6 opacity-20">
                <div className="w-16 h-16 border-4 border-blue-400 rounded-lg flex items-center justify-center">
                  <div className="text-blue-300 text-2xl">₦</div>
                </div>
              </div>

              {/* Card content */}
              <div className="relative z-10">
                <div className="flex justify-end mb-4">
                  <div className="absolute -top-4 right-6">
                    <button
                      onClick={() => openModal('instantsave')}
                      className="bg-white text-blue-600 px-4 py-2 rounded-full shadow-sm border border-gray-100 text-sm font-semibold"
                      aria-label="Create InstantSave"
                    >
                      Create instant save
                    </button>
                  </div>
                </div>
                
                <div className="mt-12">
                  <p className="text-blue-200 text-sm mb-1">My Balance</p>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-2xl font-semibold">••••• ₦</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="px-6 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h3 className="font-semibold text-gray-800 mb-3 text-sm">How does Goal Savings work?</h3>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  <span><strong>Strict Savings:</strong> You can automatically save money daily, weekly, quarterly and bi-annually with your bank as a source of funds.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  <span><strong>Flexible Savings:</strong> Choose flexible options to pick your own withdrawal day and rate.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Create InstantSave Section */}
          <div className="px-6 mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-800 text-sm">Want to create an instantSave?</h3>
              <button className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-medium">
                Actions
              </button>
            </div>
            <p className="text-xs text-gray-500 mb-4">Generate a daily, weekly or monthly with Instant Save</p>

            {/* Action Cards */}
            <div className="grid grid-cols-3 gap-3">
              <button 
                onClick={() => openModal('instantsave')}
                className="flex flex-col items-center justify-center bg-yellow-50 border border-yellow-200 rounded-xl p-4 hover:bg-yellow-100 transition"
              >
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <PiggyBank className="w-5 h-5 text-yellow-600" />
                </div>
                <span className="text-xs font-medium text-yellow-700">InstantSave</span>
              </button>

              <button 
                onClick={() => openModal('withdraw')}
                className="flex flex-col items-center justify-center bg-pink-50 border border-pink-200 rounded-xl p-4 hover:bg-pink-100 transition"
              >
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Landmark className="w-5 h-5 text-pink-600" />
                </div>
                <span className="text-xs font-medium text-pink-700">Withdraw</span>
              </button>

              <button 
                onClick={() => openModal('settings')}
                className="flex flex-col items-center justify-center bg-blue-50 border border-blue-200 rounded-xl p-4 hover:bg-blue-100 transition"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-xs font-medium text-blue-700">Settings</span>
              </button>
            </div>
          </div>

          {/* Bottom navigation removed for Goal Savings page */}
        </div>

        {/* InstantSave Modal */}
        {activeModal === 'instantsave' && (
          <div className="absolute inset-0 bg-white z-50 flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center">
              <button onClick={closeModal} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="px-6 py-6 flex-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">InstantSave</h2>
              
              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">Enter Amount</label>
                <input
                  type="text"
                  value={instantSaveAmount}
                  onChange={(e) => setInstantSaveAmount(e.target.value)}
                  className="w-full bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="₦15,000"
                />
              </div>

              <button className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-medium hover:bg-blue-700 transition">
                InstantSave
              </button>
            </div>
          </div>
        )}

        {/* Withdraw Modal */}
        {activeModal === 'withdraw' && (
          <div className="absolute inset-0 bg-white z-50 flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center">
              <button onClick={closeModal} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="px-6 py-6 flex-1">
              <div className="mb-4">
                <Landmark className="w-8 h-8 text-pink-600" />
              </div>
              
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Withdraw</h2>
              
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">Amount to withdraw (Any amount)</label>
                <input
                  type="text"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full bg-pink-50 border border-pink-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="₦15,000"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">Fund Destination</label>
                <div className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-400">
                  
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-medium hover:bg-blue-700 transition">
                Withdraw
              </button>
            </div>
          </div>
        )}

        {/* Settings Modal */}
        {activeModal === 'settings' && (
          <div className="absolute inset-0 bg-white z-50 flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center">
              <button onClick={closeModal} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="px-6 py-6 flex-1">
              <div className="mb-4">
                <Settings className="w-8 h-8 text-blue-600" />
              </div>
              
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Settings</h2>
              
              <div className="space-y-3">
                <button className="w-full bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center hover:bg-gray-100 transition">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <Settings className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800 text-sm">Instant Save Settings</h3>
                    <p className="text-xs text-gray-500">Change instant save settings here.</p>
                  </div>
                </button>

                <button onClick={() => openModal('withdrawalDate')} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center hover:bg-gray-100 transition">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <Settings className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800 text-sm">Withdrawal Date</h3>
                    <p className="text-xs text-gray-500">Change your withdrawal date here.</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Withdrawal Date picker for GoalSavings settings */}
        {activeModal === 'withdrawalDate' && (
          <div className="absolute inset-0 bg-white z-50">
            <WithdrawalDatePicker />
            <button onClick={closeModal} className="fixed top-4 left-4 p-2 rounded-full bg-white shadow">Close</button>
          </div>
        )}
      </div>
    </div>
  );
};

// SmartLockApp component (inserted from user-provided UI)
const SmartLockApp = ({ onClose }) => {
  const [currentView, setCurrentView] = useState('main');
  const [activeTab, setActiveTab] = useState('Active');

  const handleActiveTabClick = () => {
    setActiveTab('Active');
    setCurrentView('active');
  };

  const handlePaidTabClick = () => {
    setActiveTab('Paid');
    setCurrentView('main');
  };

  const renderMainView = () => (
  <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-center relative">
        <button onClick={onClose} className="absolute left-4">
          <ChevronLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Smart Lock</h1>
      </div>

      {/* Balance Card */}
      <div className="px-4 pt-4">
        <div className="bg-blue-600 rounded-3xl p-6 relative overflow-hidden" style={{ minHeight: '180px' }}>
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500 rounded-full opacity-30 blur-2xl"></div>
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-blue-700 rounded-full opacity-30 blur-3xl"></div>
          </div>
          
          <div className="relative flex justify-end mb-12">
            <button 
              onClick={() => setCurrentView('create')}
              className="bg-white text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm"
            >
              Create a smartlock
            </button>
          </div>
          <div className="relative">
            <p className="text-blue-100 text-sm mb-2">My Smartlock Balance</p>
            <div className="flex items-center gap-2">
              <span className="text-white text-3xl font-bold tracking-wider">* * * *</span>
              <Lock className="w-4 h-4 text-blue-200" />
            </div>
          </div>
        </div>
      </div>

      {/* How it works section */}
      <div className="px-4 mt-6">
        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <h2 className="font-semibold text-gray-900 mb-4 text-base">How does SmartLock work?</h2>
          <div className="space-y-3">
            <div className="flex gap-2 text-sm text-gray-700 leading-relaxed">
              <span className="text-blue-600 font-bold mt-0.5">•</span>
              <p>
                <span className="font-semibold">Lock savings for a specific time:</span> You can set money aside and this cannot be withdrawn until maturity date.
              </p>
            </div>
            <div className="flex gap-2 text-sm text-gray-700 leading-relaxed">
              <span className="text-blue-600 font-bold mt-0.5">•</span>
              <p>
                <span className="font-semibold">Flexible tenure:</span> You have options to lock funds for days, weeks, months, or even years.
              </p>
            </div>
            <div className="flex gap-2 text-sm text-gray-700 leading-relaxed">
              <span className="text-blue-600 font-bold mt-0.5">•</span>
              <p>
                <span className="font-semibold">Higher interest rates:</span> You get to experience better returns than regular savings to incentivize locking funds.
              </p>
            </div>
          </div>
        </div>
      </div>

  {/* Tabs */}
  <div className="px-4 mt-4">
        <div className="flex gap-6 border-b border-gray-200">
          <button
            onClick={handleActiveTabClick}
            className={`pb-3 font-semibold text-sm relative ${
              activeTab === 'Active'
                ? 'text-blue-600'
                : 'text-gray-500'
            }`}
          >
            Active
            {activeTab === 'Active' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
            )}
          </button>
          <button
            onClick={handlePaidTabClick}
            className={`pb-3 font-semibold text-sm relative ${
              activeTab === 'Paid'
                ? 'text-blue-600'
                : 'text-gray-500'
            }`}
          >
            Paid
            {activeTab === 'Paid' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
            )}
          </button>
        </div>
      </div>

      {/* Paid Tab Content */}
      {activeTab === 'Paid' && (
        <div className="px-4 mt-2 space-y-3 pb-4">
          {/* Dotty December Card */}
          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-3 text-base">Dotty December</h3>
                <div className="flex gap-12">
                  <div>
                    <p className="text-xs text-gray-500 mb-1.5">Initial Deposit</p>
                    <p className="font-bold text-gray-900 text-base">$1,000</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1.5">Interest Earned</p>
                    <p className="font-bold text-gray-900 text-base">$780</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rent Card */}
          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-3 text-base">Rent</h3>
                <div className="flex gap-12">
                  <div>
                    <p className="text-xs text-gray-500 mb-1.5">Initial Deposit</p>
                    <p className="font-bold text-gray-900 text-base">$1,000</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1.5">Interest Earned</p>
                    <p className="font-bold text-gray-900 text-base">$780</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating FAB and bottom nav intentionally removed for SmartLock view */}
    </div>
  );

  const renderActiveView = () => (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center relative">
        <button onClick={() => setCurrentView('main')} className="absolute left-4">
          <ChevronLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 w-full text-center">SmartLock</h1>
      </div>

      {/* Balance Card */}
      <div className="px-4 pt-4">
        <div className="bg-blue-600 rounded-3xl p-6 relative overflow-hidden" style={{ minHeight: '180px' }}>
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500 rounded-full opacity-30 blur-2xl"></div>
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-blue-700 rounded-full opacity-30 blur-3xl"></div>
          </div>
          
          <div className="relative flex justify-end mb-12">
            <button 
              onClick={() => setCurrentView('create')}
              className="bg-white text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm"
            >
              Create a smartlock
            </button>
          </div>
          <div className="relative">
            <p className="text-blue-100 text-sm mb-2">My Smartlock Balance</p>
            <div className="flex items-center gap-2">
              <span className="text-white text-3xl font-bold tracking-wider">* * * *</span>
              <Lock className="w-4 h-4 text-blue-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="px-4 mt-6 space-y-3">
        {/* Initial Deposit */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex justify-between items-start mb-1">
            <span className="text-gray-600 text-sm">Initial Deposit</span>
            <button className="text-xs text-blue-600 flex items-center gap-1 font-medium">
              Locked <Lock className="w-3 h-3" />
            </button>
          </div>
          <p className="text-gray-900 font-bold text-xl">$1,500</p>
        </div>

        {/* Interest Earned */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex justify-between items-start mb-1">
            <span className="text-gray-600 text-sm">Interest Earned</span>
            <button className="text-xs text-blue-600 font-medium">
              Lock back
            </button>
          </div>
          <p className="text-gray-900 font-bold text-xl mb-1">$450</p>
          <p className="text-gray-500 text-xs">Withdraw</p>
        </div>

        {/* Activation Date */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Activation Date</span>
            <span className="text-gray-900 font-semibold text-sm">3rd Sept 2024</span>
          </div>
        </div>

        {/* Payback Date */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Payback Date</span>
            <span className="text-gray-900 font-semibold text-sm">3rd Dec 2025 | 7:59 am</span>
          </div>
        </div>
      </div>

      {/* Top Up Button */}
      <div className="px-4 mt-6">
        <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-base shadow-sm">
          Top Up
        </button>
      </div>

      {/* Floating FAB and bottom nav intentionally removed for SmartLock active view */}
    </div>
  );

  const renderCreateView = () => (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center relative border-b border-gray-100">
        <button onClick={() => setCurrentView('main')} className="absolute left-4">
          <ChevronLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 w-full text-center">SmartLock</h1>
      </div>

      {/* Progress Bar */}
      <div className="px-4 pt-5">
        <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
          <div className="bg-blue-600 h-full rounded-full transition-all duration-300" style={{ width: '40%' }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          How long do you want lock your funds?
        </h2>
        <p className="text-sm text-gray-600 mb-8 leading-relaxed">
          Select the preferred duration you want your savings locked for & earn the attached interest
        </p>

        {/* Duration Options */}
        <div className="space-y-3">
          {[
            '31 - 60 days',
            '61 - 90 days',
            '91 - 180 days',
            '181 - 270 days',
            '271 - 365 days',
            'Above 365 days'
          ].map((duration, index) => (
            <button
              key={index}
              className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl p-4 text-left hover:border-blue-600 hover:bg-blue-100 transition-all"
            >
              <span className="text-gray-900 font-medium text-base">{duration}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Card - Rent */}
      <div className="fixed bottom-16 left-0 right-0 px-4 z-10">
        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 mb-3 text-base">Rent</h3>
              <div className="flex gap-12">
                <div>
                  <p className="text-xs text-gray-500 mb-1.5">Initial Deposit</p>
                  <p className="font-bold text-gray-900 text-base">$1,000</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1.5">Interest Earned</p>
                  <p className="font-bold text-gray-900 text-base">$780</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom nav intentionally removed for SmartLock create view */}
    </div>
  );

  // Render based on current view
  if (currentView === 'create') {
    return renderCreateView();
  }
  
  if (currentView === 'active') {
    return renderActiveView();
  }
  
  return renderMainView();
};

export default App;