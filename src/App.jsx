import { Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Plans from './components/Plans';
import TriggerPayout from './components/TriggerPayout';
import Activity from './components/Activity';

function App() {
  const location = useLocation();
  const isFullScreenApp = ['/', '/trigger'].includes(location.pathname);

  return (
    <div className={`w-full relative min-h-screen ${isFullScreenApp ? '' : 'pt-[70px] md:pt-[100px] pb-[100px] md:pb-12'}`}>
      {!isFullScreenApp && <Navigation position="top" />}
      
      <main>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/trigger" element={<TriggerPayout />} />
          <Route path="/activity" element={<Activity />} />
        </Routes>
      </main>

      {!isFullScreenApp && <Navigation position="bottom" />}
    </div>
  );
}

export default App;
