'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/lib/context/AuthContext';
import { GraduationCap, Route, Gift, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const quickLinks = [
  {
    title: 'Start Learning',
    description: 'Explore Web3 fundamentals and advanced topics',
    icon: GraduationCap,
    href: '/education',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Choose Your Path',
    description: 'Find the perfect Web3 career for you',
    icon: Route,
    href: '/career',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Discover Airdrops',
    description: 'Track and participate in crypto airdrops',
    icon: Gift,
    href: '/airdrops',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Market Insights',
    description: 'Real-time crypto market data and trends',
    icon: TrendingUp,
    href: '/market',
    color: 'from-orange-500 to-red-500',
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {user?.displayName?.split(' ')[0]}!
          </h1>
          <p className="text-gray-400 text-lg">
            Ready to continue your Web3 journey?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-card rounded-xl p-6 border border-gray-800 hover:border-accent transition-all duration-200 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {link.title}
                </h3>
                <p className="text-gray-400">{link.description}</p>
              </Link>
            );
          })}
        </div>

        <div className="bg-card rounded-xl p-6 border border-gray-800">
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span>Complete your profile to unlock personalized recommendations</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span>Choose a career path to get a customized learning roadmap</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span>Track your progress across education modules and airdrops</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}