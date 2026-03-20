import React, { createContext, useContext, useState } from 'react';

const mockData = {
  cities: ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai'],
  platforms: [
    { name: 'Zomato', icon: '🍕' },
    { name: 'Swiggy', icon: '🛵' },
    { name: 'Blinkit', icon: '⚡' },
    { name: 'Zepto', icon: '🥦' },
    { name: 'Amazon', icon: '📦' },
    { name: 'Dunzo', icon: '🏍️' }
  ],
  plans: [
    { id: 'Basic', name: 'Basic Shield', price: 45, max: 1500, triggers: 2, recommended: false, maxCover: false, coverItems: ['Heavy Rain', 'Extreme Heat'] },
    { id: 'Smart', name: 'Smart Shield', price: 85, max: 3000, triggers: 4, recommended: true, maxCover: false, coverItems: ['Heavy Rain', 'Extreme Heat', 'Poor AQI', 'App Downtime'] },
    { id: 'Pro', name: 'Pro Shield', price: 125, max: 5000, triggers: 6, recommended: false, maxCover: true, coverItems: ['All Smart Features', 'Accident Cover', 'Peak Hour Multiplier'] }
  ],
  activities: [
    { date: 'Today, 2:15 PM', desc: 'App Downtime Payout', amount: 350, status: 'PAID' },
    { date: 'Mon, 6:00 PM', desc: 'Extreme Heat Compensation', amount: 410, status: 'PAID' },
    { date: 'Last week', desc: 'Heavy Rain Alert', amount: 480, status: 'PAID' },
    { date: 'Last week', desc: 'Premium Deduction (Smart)', amount: -85, status: 'CLEAR' },
  ]
};

const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, setState] = useState({
    userName: '',
    city: 'Mumbai',
    platform: 'Zomato',
    plan: 'Smart'
  });

  const updateState = (newState) => {
    setState(prev => ({ ...prev, ...newState }));
  };

  return (
    <AppContext.Provider value={{ state, updateState, data: mockData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  return useContext(AppContext);
}
