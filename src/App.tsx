import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import SandboxDemo from './components/SandboxDemo';

export default function App() {
  const [mode, setMode] = useState<'landing' | 'sandbox'>('landing');

  return (
    <div id="app-viewport" className="min-h-screen bg-[#050A0E]">
      {mode === 'landing' ? (
        <LandingPage onLaunchDemo={() => setMode('sandbox')} />
      ) : (
        <SandboxDemo onBackToLanding={() => setMode('landing')} />
      )}
    </div>
  );
}
