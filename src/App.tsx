import React from 'react';
import { SystemHeader } from './components/SystemHeader';
import { AtAGlance } from './components/AtAGlance';
import { Capabilities } from './components/Capabilities';
import { ExecutionLog } from './components/ExecutionLog';
import { RunningServices } from './components/RunningServices';
import { AuxiliaryModules } from './components/AuxiliaryModules';
import { Contact } from './components/Contact';
import { SystemFooter } from './components/SystemFooter';
import { ScrollProgress } from './components/ScrollProgress';
import { MetaTags } from './components/MetaTags';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e8e8]">
      <MetaTags />
      <ScrollProgress />
      <SystemHeader />
      {/* <AtAGlance /> */}
      <Capabilities />
      {/* <ExecutionLog /> */}
      <AuxiliaryModules />
      <RunningServices />
      
      <Contact />
      <SystemFooter />
    </div>
  );
}