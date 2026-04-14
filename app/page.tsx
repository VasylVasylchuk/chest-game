'use client';
import dynamic from 'next/dynamic';

const GameCanvas = dynamic(() => import('@/src/component/GameCanvas'), { 
  ssr: false 
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-4">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm lg:flex flex-col">
        <h1 className="text-4xl font-bold text-yellow-500 mb-8 tracking-widest">
          TREASURE HUNT
        </h1>
        
        <GameCanvas />
        
        <div className="mt-8 text-slate-400 text-center">
          <p>Task: Open 6 chests to win</p>
          <p className="text-xs mt-2 opacity-50">Built with Next.js & PixiJS v8</p>
        </div>
      </div>
    </main>
  );
}