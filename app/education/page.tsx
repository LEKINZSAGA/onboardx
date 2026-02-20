'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/lib/context/AuthContext';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, setDoc, doc, deleteDoc } from 'firebase/firestore';
import { ExternalLink, CheckCircle2, Circle } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  url: string;
}

interface Section {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
}

const educationSections: Section[] = [
  {
    id: 'web3-basics',
    title: 'Web3 Basics',
    description: 'Understand the fundamentals of blockchain and decentralized technology',
    resources: [
      { id: 'web3-1', title: 'What is Web3?', url: '#' },
      { id: 'web3-2', title: 'Blockchain Fundamentals', url: '#' },
      { id: 'web3-3', title: 'Decentralization Explained', url: '#' },
      { id: 'web3-4', title: 'Web2 vs Web3', url: '#' },
      { id: 'web3-5', title: 'Getting Started with Crypto', url: '#' },
    ],
  },
  {
    id: 'defi',
    title: 'DeFi',
    description: 'Learn about decentralized finance protocols and yield farming',
    resources: [
      { id: 'defi-1', title: 'Introduction to DeFi', url: '#' },
      { id: 'defi-2', title: 'Liquidity Pools Explained', url: '#' },
      { id: 'defi-3', title: 'Yield Farming Strategies', url: '#' },
      { id: 'defi-4', title: 'Understanding DEXs', url: '#' },
      { id: 'defi-5', title: 'Lending and Borrowing', url: '#' },
    ],
  },
  {
    id: 'wallet-security',
    title: 'Wallet Security',
    description: 'Protect your crypto assets with best security practices',
    resources: [
      { id: 'wallet-1', title: 'Types of Wallets', url: '#' },
      { id: 'wallet-2', title: 'Setting Up MetaMask', url: '#' },
      { id: 'wallet-3', title: 'Seed Phrase Security', url: '#' },
      { id: 'wallet-4', title: 'Avoiding Scams', url: '#' },
      { id: 'wallet-5', title: 'Hardware Wallets Guide', url: '#' },
    ],
  },
  {
    id: 'smart-contracts',
    title: 'Smart Contracts',
    description: 'Dive into smart contract development and Solidity',
    resources: [
      { id: 'contract-1', title: 'Smart Contracts 101', url: '#' },
      { id: 'contract-2', title: 'Introduction to Solidity', url: '#' },
      { id: 'contract-3', title: 'Deploying Your First Contract', url: '#' },
      { id: 'contract-4', title: 'Contract Security Best Practices', url: '#' },
    ],
  },
  {
    id: 'nfts',
    title: 'NFTs',
    description: 'Explore the world of non-fungible tokens and digital ownership',
    resources: [
      { id: 'nft-1', title: 'What are NFTs?', url: '#' },
      { id: 'nft-2', title: 'NFT Standards (ERC-721, ERC-1155)', url: '#' },
      { id: 'nft-3', title: 'Creating and Minting NFTs', url: '#' },
      { id: 'nft-4', title: 'NFT Marketplaces', url: '#' },
    ],
  },
  {
    id: 'onchain-research',
    title: 'Onchain Research',
    description: 'Master blockchain analytics and data interpretation',
    resources: [
      { id: 'research-1', title: 'Reading Blockchain Explorers', url: '#' },
      { id: 'research-2', title: 'Analyzing On-chain Metrics', url: '#' },
      { id: 'research-3', title: 'Whale Tracking', url: '#' },
      { id: 'research-4', title: 'Using Dune Analytics', url: '#' },
    ],
  },
];

export default function EducationPage() {
  const { user } = useAuth();
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadProgress();
    }
  }, [user]);

  const loadProgress = async () => {
    if (!user) return;

    try {
      const q = query(
        collection(db, 'progress'),
        where('userId', '==', user.uid),
        where('sectionType', '==', 'education')
      );

      const snapshot = await getDocs(q);
      const completed = new Set<string>();
      snapshot.forEach((doc) => {
        completed.add(doc.data().itemId);
      });

      setCompletedItems(completed);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const toggleItem = async (itemId: string) => {
    if (!user) return;

    const isCompleted = completedItems.has(itemId);
    const docRef = doc(db, 'progress', `${user.uid}_education_${itemId}`);

    try {
      if (isCompleted) {
        await deleteDoc(docRef);
        setCompletedItems((prev) => {
          const next = new Set(prev);
          next.delete(itemId);
          return next;
        });
      } else {
        await setDoc(docRef, {
          userId: user.uid,
          sectionType: 'education',
          itemId: itemId,
          status: 'completed',
        });
        setCompletedItems((prev) => new Set(prev).add(itemId));
      }
    } catch (error) {
      //
    }
  };

  const totalItems = educationSections.reduce((acc, section) => acc + section.resources.length, 0);
  const completedCount = completedItems.size;
  const progressPercentage = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Education</h1>
          <p className="text-gray-400 text-lg">
            Master Web3 fundamentals and advanced concepts
          </p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-gray-800 mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-semibold">Your Progress</h2>
            <span className="text-2xl font-bold text-accent">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-cyan-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            {completedCount} of {totalItems} items completed
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {educationSections.map((section) => (
              <div
                key={section.id}
                className="bg-card rounded-xl p-6 border border-gray-800 hover:border-accent/50 transition-all duration-200"
              >
                <h3 className="text-2xl font-bold mb-2">{section.title}</h3>
                <p className="text-gray-400 mb-4">{section.description}</p>

                <div className="space-y-2">
                  {section.resources.map((resource) => {
                    const isCompleted = completedItems.has(resource.id);

                    return (
                      <div
                        key={resource.id}
                        className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-all duration-200"
                      >
                        <button
                          onClick={() => toggleItem(resource.id)}
                          className="flex-shrink-0"
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="text-green-500" size={20} />
                          ) : (
                            <Circle className="text-gray-600" size={20} />
                          )}
                        </button>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex-1 flex items-center gap-2 ${
                            isCompleted ? 'text-gray-500 line-through' : 'text-white hover:text-accent'
                          }`}
                        >
                          <span>{resource.title}</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}