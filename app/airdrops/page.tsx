'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/lib/context/AuthContext';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, setDoc, doc } from 'firebase/firestore';
import { ExternalLink } from 'lucide-react';

interface Airdrop {
  id: string;
  projectName: string;
  description: string;
  link: string;
  difficulty: string;
  createdAt: any;
}

interface AirdropProgress {
  [key: string]: string;
}

export default function AirdropsPage() {
  const { user } = useAuth();
  const [airdrops, setAirdrops] = useState<Airdrop[]>([]);
  const [progress, setProgress] = useState<AirdropProgress>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAirdrops();
  }, []);

  useEffect(() => {
    if (user) {
      loadProgress();
    }
  }, [user]);

  const loadAirdrops = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'airdrops'));
      const airdropsList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Airdrop[];

      setAirdrops(airdropsList);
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
        where('sectionType', '==', 'airdrop')
      );

      const snapshot = await getDocs(q);
      const progressMap: AirdropProgress = {};
      snapshot.forEach((doc) => {
        const data = doc.data();
        progressMap[data.itemId] = data.status;
      });

      setProgress(progressMap);
    } catch (error) {
      //
    }
  };

  const updateStatus = async (airdropId: string, status: string) => {
    if (!user) return;

    try {
      const docRef = doc(db, 'progress', `${user.uid}_airdrop_${airdropId}`);
      await setDoc(docRef, {
        userId: user.uid,
        sectionType: 'airdrop',
        itemId: airdropId,
        status: status,
      });

      setProgress((prev) => ({
        ...prev,
        [airdropId]: status,
      }));
    } catch (error) {
      //
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'hard':
        return 'bg-red-500/20 text-red-500 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Not Started':
        return 'bg-gray-700 text-gray-300';
      case 'In Progress':
        return 'bg-blue-500/20 text-blue-500 border border-blue-500/30';
      case 'Done':
        return 'bg-green-500/20 text-green-500 border border-green-500/30';
      default:
        return 'bg-gray-700 text-gray-300';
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
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Airdrops</h1>
          <p className="text-gray-400 text-lg">
            Track and participate in potential crypto airdrops
          </p>
        </div>

        {airdrops.length === 0 ? (
          <div className="bg-card rounded-xl p-12 border border-gray-800 text-center">
            <p className="text-gray-400 text-lg">No airdrops available at the moment</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-900/50 border-b border-gray-800">
                  <tr>
                    <th className="text-left p-4 font-semibold text-gray-300">Project</th>
                    <th className="text-left p-4 font-semibold text-gray-300">Description</th>
                    <th className="text-left p-4 font-semibold text-gray-300">Difficulty</th>
                    <th className="text-left p-4 font-semibold text-gray-300">Link</th>
                    <th className="text-left p-4 font-semibold text-gray-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {airdrops.map((airdrop, idx) => (
                    <tr
                      key={airdrop.id}
                      className={`border-b border-gray-800 hover:bg-gray-900/30 transition-colors ${
                        idx === airdrops.length - 1 ? 'border-b-0' : ''
                      }`}
                    >
                      <td className="p-4 font-semibold">{airdrop.projectName}</td>
                      <td className="p-4 text-gray-400">{airdrop.description}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(airdrop.difficulty)}`}>
                          {airdrop.difficulty}
                        </span>
                      </td>
                      <td className="p-4">
                        <a
                          href={airdrop.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-accent hover:text-blue-400 transition-colors"
                        >
                          <span>Visit</span>
                          <ExternalLink size={16} />
                        </a>
                      </td>
                      <td className="p-4">
                        <select
                          value={progress[airdrop.id] || 'Not Started'}
                          onChange={(e) => updateStatus(airdrop.id, e.target.value)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all ${getStatusColor(
                            progress[airdrop.id] || 'Not Started'
                          )}`}
                          style={{ backgroundColor: 'transparent' }}
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Done">Done</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}