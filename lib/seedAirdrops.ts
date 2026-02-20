import { db } from './firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

export const seedAirdrops = async () => {
  const airdrops = [
    {
      id: 'airdrop-1',
      projectName: 'LayerZero',
      description: 'Cross-chain messaging protocol - Complete transactions across supported chains',
      link: 'https://layerzero.network',
      difficulty: 'Medium',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-2',
      projectName: 'zkSync',
      description: 'Ethereum Layer 2 scaling solution - Bridge assets and use dApps',
      link: 'https://zksync.io',
      difficulty: 'Easy',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-3',
      projectName: 'StarkNet',
      description: 'Layer 2 scaling solution - Deploy and interact with smart contracts',
      link: 'https://starknet.io',
      difficulty: 'Medium',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-4',
      projectName: 'Arbitrum Odyssey',
      description: 'Complete tasks across Arbitrum ecosystem projects',
      link: 'https://arbitrum.io',
      difficulty: 'Easy',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-5',
      projectName: 'Optimism Quests',
      description: 'Participate in Optimism governance and ecosystem activities',
      link: 'https://optimism.io',
      difficulty: 'Easy',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-6',
      projectName: 'Sui Network',
      description: 'New Layer 1 blockchain - Test network activities and NFT minting',
      link: 'https://sui.io',
      difficulty: 'Medium',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-7',
      projectName: 'Aptos',
      description: 'High-performance Layer 1 - Deploy and test applications',
      link: 'https://aptos.dev',
      difficulty: 'Hard',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-8',
      projectName: 'Scroll',
      description: 'zkEVM Layer 2 - Bridge and transact on testnet',
      link: 'https://scroll.io',
      difficulty: 'Easy',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-9',
      projectName: 'Linea',
      description: 'ConsenSys zkEVM - Complete testnet tasks and quests',
      link: 'https://linea.build',
      difficulty: 'Medium',
      createdAt: new Date(),
    },
    {
      id: 'airdrop-10',
      projectName: 'Celestia',
      description: 'Modular blockchain network - Run light nodes and participate',
      link: 'https://celestia.org',
      difficulty: 'Hard',
      createdAt: new Date(),
    },
  ];

  for (const airdrop of airdrops) {
    const docRef = doc(db, 'airdrops', airdrop.id);
    await setDoc(docRef, airdrop);
  }
};