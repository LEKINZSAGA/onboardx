'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/lib/context/AuthContext';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc, collection, query, where, getDocs, setDoc, deleteDoc } from 'firebase/firestore';
import { Code, Users, FileText, Search, TrendingUp, CheckCircle2, Circle } from 'lucide-react';

type Role = 'developer' | 'community' | 'content' | 'research' | 'trader' | null;

interface RoadmapStep {
  id: string;
  title: string;
  description: string;
}

interface RoleData {
  id: Role;
  title: string;
  icon: any;
  color: string;
  skills: string[];
  tools: string[];
  roadmap: RoadmapStep[];
  timeline: string;
}

const roles: RoleData[] = [
  {
    id: 'developer',
    title: 'Developer',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    skills: ['Solidity', 'JavaScript/TypeScript', 'React', 'Web3.js/Ethers.js', 'Smart Contract Security'],
    tools: ['Hardhat', 'Remix IDE', 'MetaMask', 'Foundry', 'OpenZeppelin'],
    roadmap: [
      { id: 'dev-1', title: 'Learn JavaScript/TypeScript fundamentals', description: 'Master modern JavaScript and TypeScript' },
      { id: 'dev-2', title: 'Understand blockchain basics', description: 'Learn how blockchain technology works' },
      { id: 'dev-3', title: 'Study Solidity programming', description: 'Deep dive into Solidity language' },
      { id: 'dev-4', title: 'Build your first smart contract', description: 'Create and deploy a simple contract' },
      { id: 'dev-5', title: 'Learn Web3 frontend integration', description: 'Connect dApps to smart contracts' },
      { id: 'dev-6', title: 'Master testing and security', description: 'Write tests and audit contracts' },
    ],
    timeline: '6-9 months',
  },
  {
    id: 'community',
    title: 'Community Manager',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
    skills: ['Communication', 'Discord/Telegram Management', 'Event Planning', 'Conflict Resolution', 'Social Media'],
    tools: ['Discord', 'Telegram', 'Twitter/X', 'Notion', 'Google Analytics'],
    roadmap: [
      { id: 'comm-1', title: 'Learn Web3 fundamentals', description: 'Understand the ecosystem you\'ll manage' },
      { id: 'comm-2', title: 'Study community platforms', description: 'Master Discord, Telegram, and social media' },
      { id: 'comm-3', title: 'Develop communication skills', description: 'Learn professional community engagement' },
      { id: 'comm-4', title: 'Practice event organization', description: 'Host AMAs, spaces, and community calls' },
      { id: 'comm-5', title: 'Build moderation expertise', description: 'Learn to manage and moderate communities' },
    ],
    timeline: '3-6 months',
  },
  {
    id: 'content',
    title: 'Content Creator',
    icon: FileText,
    color: 'from-green-500 to-emerald-500',
    skills: ['Writing', 'Video Editing', 'SEO', 'Social Media Marketing', 'Storytelling'],
    tools: ['Canva', 'Adobe Suite', 'Medium', 'YouTube', 'Twitter/X'],
    roadmap: [
      { id: 'content-1', title: 'Understand Web3 concepts deeply', description: 'Build solid knowledge foundation' },
      { id: 'content-2', title: 'Choose your content medium', description: 'Written, video, or mixed content' },
      { id: 'content-3', title: 'Learn content creation tools', description: 'Master editing and design software' },
      { id: 'content-4', title: 'Build your personal brand', description: 'Establish presence on social platforms' },
      { id: 'content-5', title: 'Create consistent content', description: 'Develop publishing schedule and workflow' },
    ],
    timeline: '4-6 months',
  },
  {
    id: 'research',
    title: 'Research Analyst',
    icon: Search,
    color: 'from-orange-500 to-red-500',
    skills: ['Data Analysis', 'On-chain Analytics', 'Report Writing', 'Critical Thinking', 'Financial Analysis'],
    tools: ['Dune Analytics', 'Nansen', 'Glassnode', 'DefiLlama', 'Messari'],
    roadmap: [
      { id: 'research-1', title: 'Master blockchain fundamentals', description: 'Understand how to read blockchain data' },
      { id: 'research-2', title: 'Learn analytics tools', description: 'Get proficient with Dune, Nansen, etc.' },
      { id: 'research-3', title: 'Study tokenomics', description: 'Understand token economics and metrics' },
      { id: 'research-4', title: 'Practice writing reports', description: 'Develop clear research documentation' },
      { id: 'research-5', title: 'Build a research portfolio', description: 'Publish analyses and insights' },
    ],
    timeline: '5-8 months',
  },
  {
    id: 'trader',
    title: 'Trader',
    icon: TrendingUp,
    color: 'from-yellow-500 to-orange-500',
    skills: ['Technical Analysis', 'Risk Management', 'Market Psychology', 'DeFi Protocols', 'Portfolio Management'],
    tools: ['TradingView', 'DEXs (Uniswap, etc.)', 'CEXs (Binance, etc.)', 'Coingecko', 'DexScreener'],
    roadmap: [
      { id: 'trader-1', title: 'Learn market fundamentals', description: 'Understand trading basics and terminology' },
      { id: 'trader-2', title: 'Study technical analysis', description: 'Master chart patterns and indicators' },
      { id: 'trader-3', title: 'Practice with small amounts', description: 'Start trading with minimal capital' },
      { id: 'trader-4', title: 'Develop risk management', description: 'Learn position sizing and stop losses' },
      { id: 'trader-5', title: 'Build trading strategy', description: 'Create and backtest your approach' },
      { id: 'trader-6', title: 'Master DeFi trading', description: 'Learn DEX trading and yield strategies' },
    ],
    timeline: '6-12 months',
  },
];

export default function CareerPage() {
  const { user } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [loading, setLoading] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (user) {
      loadUserRole();
    }
  }, [user]);

  useEffect(() => {
    if (user && selectedRole) {
      loadProgress();
    }
  }, [user, selectedRole]);

  const loadUserRole = async () => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists() && userSnap.data().selectedRole) {
        setSelectedRole(userSnap.data().selectedRole);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const loadProgress = async () => {
    if (!user) return;

    try {
      const q = query(
        collection(db, 'progress'),
        where('userId', '==', user.uid),
        where('sectionType', '==', 'career')
      );

      const snapshot = await getDocs(q);
      const completed = new Set<string>();
      snapshot.forEach((doc) => {
        completed.add(doc.data().itemId);
      });

      setCompletedSteps(completed);
    } catch (error) {
      //
    }
  };

  const handleRoleSelect = async (roleId: Role) => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        selectedRole: roleId,
      });
      setSelectedRole(roleId);
    } catch (error) {
      //
    }
  };

  const toggleStep = async (stepId: string) => {
    if (!user) return;

    const isCompleted = completedSteps.has(stepId);
    const docRef = doc(db, 'progress', `${user.uid}_career_${stepId}`);

    try {
      if (isCompleted) {
        await deleteDoc(docRef);
        setCompletedSteps((prev) => {
          const next = new Set(prev);
          next.delete(stepId);
          return next;
        });
      } else {
        await setDoc(docRef, {
          userId: user.uid,
          sectionType: 'career',
          itemId: stepId,
          status: 'completed',
        });
        setCompletedSteps((prev) => new Set(prev).add(stepId));
      }
    } catch (error) {
      //
    }
  };

  const currentRole = roles.find((r) => r.id === selectedRole);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Career Paths</h1>
          <p className="text-gray-400 text-lg">
            Choose your Web3 career path and follow a personalized roadmap
          </p>
        </div>

        {!selectedRole ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className="group bg-card rounded-xl p-6 border border-gray-800 hover:border-accent transition-all duration-200 hover:shadow-xl hover:shadow-accent/10 text-left"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {role.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Timeline: {role.timeline}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {role.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-card rounded-xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                {currentRole && (
                  <>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${currentRole.color} flex items-center justify-center`}>
                      <currentRole.icon className="text-white" size={32} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{currentRole.title}</h2>
                      <p className="text-gray-400">Estimated timeline: {currentRole.timeline}</p>
                    </div>
                  </>
                )}
              </div>
              <button
                onClick={() => setSelectedRole(null)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Change Role
              </button>
            </div>

            {currentRole && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card rounded-xl p-6 border border-gray-800">
                    <h3 className="text-xl font-bold mb-4">Required Skills</h3>
                    <div className="space-y-2">
                      {currentRole.skills.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-accent"></div>
                          <span className="text-gray-300">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-6 border border-gray-800">
                    <h3 className="text-xl font-bold mb-4">Tools to Learn</h3>
                    <div className="space-y-2">
                      {currentRole.tools.map((tool, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-gray-300">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 border border-gray-800">
                  <h3 className="text-xl font-bold mb-4">Learning Roadmap</h3>
                  <div className="space-y-3">
                    {currentRole.roadmap.map((step, idx) => {
                      const isCompleted = completedSteps.has(step.id);
                      return (
                        <div
                          key={step.id}
                          className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-all duration-200"
                        >
                          <button
                            onClick={() => toggleStep(step.id)}
                            className="flex-shrink-0 mt-1"
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="text-green-500" size={24} />
                            ) : (
                              <Circle className="text-gray-600" size={24} />
                            )}
                          </button>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <span className="text-sm font-medium text-accent">Step {idx + 1}</span>
                              <h4 className={`text-lg font-semibold ${isCompleted ? 'text-gray-500 line-through' : ''}`}>
                                {step.title}
                              </h4>
                            </div>
                            <p className="text-gray-400 text-sm">{step.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}