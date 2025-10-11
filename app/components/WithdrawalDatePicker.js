import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function WithdrawalDatePicker() {
  const [selectedDate, setSelectedDate] = useState('22/09/2025');
  const [currentMonth, setCurrentMonth] = useState(8); // September (0-indexed)
  const [currentYear, setCurrentYear] = useState(2025);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
  const prevMonthStart = prevMonthDays - firstDayOfMonth + 1;

  const isDateHighlighted = (day) => {
    const highlightedDates = [16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27];
    return highlightedDates.includes(day);
  };

  const isDateSelected = (day) => {
    return day === 16 || day === 27;
  };

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const renderCalendarDays = () => {
    const days = [];

    // Previous month days
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(
        <div
          key={`prev-${i}`}
          className="h-10 flex items-center justify-center text-gray-300 text-sm"
        >
          {prevMonthStart + i}
        </div>
      );
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const isHighlighted = isDateHighlighted(day);
      const isSelected = isDateSelected(day);

      days.push(
        <div
          key={day}
          className={`h-10 flex items-center justify-center text-sm cursor-pointer relative
            ${isSelected ? 'bg-blue-600 text-white rounded-lg font-medium' : ''}
            ${isHighlighted && !isSelected ? 'bg-blue-50 text-blue-600 rounded-lg' : ''}
            ${!isHighlighted && !isSelected ? 'text-gray-700 hover:bg-gray-100 rounded-lg' : ''}
          `}
        >
          {day}
        </div>
      );
    }

    // Next month days to fill the grid
    const totalCells = days.length;
    const remainingCells = 35 - totalCells; // 5 rows * 7 days = 35
    for (let i = 1; i <= remainingCells; i++) {
      days.push(
        <div
          key={`next-${i}`}
          className="h-10 flex items-center justify-center text-gray-300 text-sm"
        >
          {i}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full">
        {/* Back button */}
        <button className="mb-4 p-2 hover:bg-gray-100 rounded-lg">
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>

        {/* Card container */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Withdrawal Date
            </h2>
            <p className="text-sm text-gray-500">
              Change your withdrawal date here.
            </p>
          </div>

          {/* Date input field */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="DD/MM/YYYY"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            {/* Month navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={goToPrevMonth}
                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-blue-600" />
              </button>
              
              <h3 className="text-base font-semibold text-gray-900">
                {months[currentMonth]} {currentYear}
              </h3>
              
              <button
                onClick={goToNextMonth}
                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-blue-600" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                <div
                  key={day}
                  className="h-8 flex items-center justify-center text-xs font-medium text-gray-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {renderCalendarDays()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
