'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/lib/context/AuthContext';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { User, Mail, Calendar, Award, Target, TrendingUp } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [userData, setUserData] = useState<any>(null);
  const [stats, setStats] = useState({
    educationProgress: 0,
    careerProgress: 0,
    airdropsCompleted: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserData();
      loadStats();
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        setUserData(userSnap.data());
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    if (!user) return;

    try {
      const progressRef = collection(db, 'progress');
      const q = query(progressRef, where('userId', '==', user.uid));
      const snapshot = await getDocs(q);

      let educationCount = 0;
      let careerCount = 0;
      let airdropsCompleted = 0;

      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.sectionType === 'education') {
          educationCount++;
        } else if (data.sectionType === 'career') {
          careerCount++;
        } else if (data.sectionType === 'airdrop' && data.status === 'Done') {
          airdropsCompleted++;
        }
      });

      setStats({
        educationProgress: educationCount,
        careerProgress: careerCount,
        airdropsCompleted,
      });
    } catch (error) {
      //
    }
  };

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
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Profile</h1>
          <p className="text-gray-400 text-lg">
            Your Web3 learning journey at a glance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-card rounded-xl p-8 border border-gray-800">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center text-4xl font-bold">
                {user?.displayName?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-4">{user?.displayName}</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Mail size={20} className="text-accent" />
                    <span>{user?.email}</span>
                  </div>
                  {userData?.createdAt && (
                    <div className="flex items-center gap-3 text-gray-300">
                      <Calendar size={20} className="text-accent" />
                      <span>
                        Joined {new Date(userData.createdAt.toDate()).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  {userData?.selectedRole && (
                    <div className="flex items-center gap-3 text-gray-300">
                      <Target size={20} className="text-accent" />
                      <span className="capitalize">
                        Career Path: {userData.selectedRole}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-accent to-cyan-500 rounded-xl p-6 text-white">
            <Award size={40} className="mb-4" />
            <h3 className="text-2xl font-bold mb-2">Learning Streak</h3>
            <p className="text-5xl font-bold mb-2">
              {stats.educationProgress + stats.careerProgress}
            </p>
            <p className="opacity-90">Total items completed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl p-6 border border-gray-800 hover:border-accent/50 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Education</h3>
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Award className="text-blue-500" size={20} />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">{stats.educationProgress}</p>
            <p className="text-gray-400 text-sm">Lessons completed</p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-gray-800 hover:border-accent/50 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Career Path</h3>
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Target className="text-purple-500" size={20} />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">{stats.careerProgress}</p>
            <p className="text-gray-400 text-sm">Roadmap steps done</p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-gray-800 hover:border-accent/50 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Airdrops</h3>
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <TrendingUp className="text-green-500" size={20} />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">{stats.airdropsCompleted}</p>
            <p className="text-gray-400 text-sm">Opportunities done</p>
          </div>
        </div>

        <div className="mt-8 bg-card rounded-xl p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4">Quick Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
              <p className="text-gray-300">
                Complete daily learning tasks to maintain your streak
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
              <p className="text-gray-300">
                Follow your personalized career roadmap for structured learning
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
              <p className="text-gray-300">
                Participate in multiple airdrops to maximize opportunities
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
              <p className="text-gray-300">
                Check the market page regularly to stay updated on crypto trends
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}