import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Gamepad2, Trophy, Shield, Sparkles } from 'lucide-react';

export default function WelcomeScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {/* Main Card */}
        <div className="glass-effect rounded-3xl p-8 text-center space-y-8">
          {/* Logo and Title */}
          <div className="space-y-4">
            <div className="w-20 h-20 bg-secondary rounded-2xl mx-auto flex items-center justify-center text-4xl animate-bounce-slow">
              🎓
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">EduQuest X</h1>
              <p className="text-white/80 text-lg">Gamified learning powered by X Layer</p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Gamepad2 size={20} />
              </div>
              <span className="text-sm font-medium">Interactive Learning Games</span>
            </div>
            
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Trophy size={20} />
              </div>
              <span className="text-sm font-medium">Earn NFT Achievements</span>
            </div>
            
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Shield size={20} />
              </div>
              <span className="text-sm font-medium">Safe & Secure</span>
            </div>
            
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <span className="text-sm font-medium">Parent Dashboard</span>
            </div>
          </div>

          {/* Connect Wallet */}
          <div className="space-y-4">
            <p className="text-white/70 text-sm">Connect your OKX Wallet to get started</p>
            <ConnectButton />
          </div>

          {/* Info */}
          <div className="text-xs text-white/60 space-y-2">
            <p>Powered by X Layer Network</p>
            <p>For children ages 5-10</p>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="relative -mt-32 pointer-events-none">
          <div className="absolute top-10 left-4 w-8 h-8 bg-secondary/30 rounded-full animate-pulse"></div>
          <div className="absolute top-20 right-8 w-6 h-6 bg-accent/30 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-10 left-8 w-4 h-4 bg-primary/30 rounded-full animate-pulse delay-700"></div>
        </div>
      </div>
    </div>
  );
}