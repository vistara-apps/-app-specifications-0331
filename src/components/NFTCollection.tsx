import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { Star, Trophy, Gift, Sparkles, Share, Download } from 'lucide-react';

export default function NFTCollection() {
  const { activeChild } = useUser();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedNFT, setSelectedNFT] = useState<any>(null);

  const nftCollection = [
    {
      id: 1,
      name: 'Math Master Badge',
      type: 'achievement',
      rarity: 'rare',
      image: '🏆',
      description: 'Awarded for completing 10 math lessons with perfect scores',
      earnedDate: '2024-01-15',
      attributes: { subject: 'Math', difficulty: 'Advanced' },
    },
    {
      id: 2,
      name: 'Reading Star Trophy',
      type: 'achievement',
      rarity: 'epic',
      image: '⭐',
      description: 'Earned by reading 50 books and passing comprehension tests',
      earnedDate: '2024-01-10',
      attributes: { subject: 'Reading', books: '50' },
    },
    {
      id: 3,
      name: 'Science Explorer Medal',
      type: 'achievement',
      rarity: 'rare',
      image: '🔬',
      description: 'Discovered for completing all science experiments',
      earnedDate: '2024-01-08',
      attributes: { subject: 'Science', experiments: '15' },
    },
    {
      id: 4,
      name: 'Rainbow Pet Dragon',
      type: 'collectible',
      rarity: 'legendary',
      image: '🐉',
      description: 'A magical companion that grows with your learning journey',
      earnedDate: '2024-01-05',
      attributes: { type: 'Pet', element: 'Rainbow' },
    },
    {
      id: 5,
      name: 'Wizard Hat',
      type: 'cosmetic',
      rarity: 'common',
      image: '🧙‍♂️',
      description: 'A mystical hat that boosts learning magic',
      earnedDate: '2024-01-12',
      attributes: { type: 'Hat', boost: 'Wisdom' },
    },
    {
      id: 6,
      name: 'Quick Learner Badge',
      type: 'achievement',
      rarity: 'uncommon',
      image: '⚡',
      description: 'Earned for completing lessons in record time',
      earnedDate: '2024-01-20',
      attributes: { type: 'Speed', timeBonus: 'x2' },
    },
  ];

  const filters = [
    { id: 'all', label: 'All NFTs', count: nftCollection.length },
    { id: 'achievement', label: 'Achievements', count: nftCollection.filter(n => n.type === 'achievement').length },
    { id: 'collectible', label: 'Collectibles', count: nftCollection.filter(n => n.type === 'collectible').length },
    { id: 'cosmetic', label: 'Cosmetics', count: nftCollection.filter(n => n.type === 'cosmetic').length },
  ];

  const filteredNFTs = selectedFilter === 'all' 
    ? nftCollection 
    : nftCollection.filter(nft => nft.type === selectedFilter);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 bg-gray-400/20';
      case 'uncommon': return 'border-green-400 bg-green-400/20';
      case 'rare': return 'border-blue-400 bg-blue-400/20';
      case 'epic': return 'border-purple-400 bg-purple-400/20';
      case 'legendary': return 'border-yellow-400 bg-yellow-400/20';
      default: return 'border-white/20 bg-white/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white">NFT Collection</h1>
            <p className="text-white/70">{activeChild?.name}'s digital treasures</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-secondary">{nftCollection.length}</div>
            <div className="text-sm text-white/70">Total NFTs</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Achievements', value: nftCollection.filter(n => n.type === 'achievement').length, icon: Trophy },
            { label: 'Collectibles', value: nftCollection.filter(n => n.type === 'collectible').length, icon: Gift },
            { label: 'Cosmetics', value: nftCollection.filter(n => n.type === 'cosmetic').length, icon: Sparkles },
            { label: 'Total Value', value: '125 OKB', icon: Star },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/10 rounded-xl p-4 text-center">
                <Icon className="text-secondary mx-auto mb-2" size={20} />
                <div className="font-bold text-white">{stat.value}</div>
                <div className="text-white/60 text-xs">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Filter Collection</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedFilter === filter.id
                  ? 'border-secondary bg-secondary/20'
                  : 'border-white/20 bg-white/10 hover:border-white/40'
              }`}
            >
              <div className="text-white font-medium text-sm">{filter.label}</div>
              <div className="text-white/60 text-xs">{filter.count} items</div>
            </button>
          ))}
        </div>
      </div>

      {/* NFT Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNFTs.map((nft) => (
          <div
            key={nft.id}
            onClick={() => setSelectedNFT(nft)}
            className={`glass-effect rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-200 border-2 ${getRarityColor(nft.rarity)}`}
          >
            <div className="text-center mb-4">
              <div className="text-6xl mb-3 animate-pulse-glow">{nft.image}</div>
              <h3 className="font-bold text-white text-lg mb-1">{nft.name}</h3>
              <span className={`text-xs px-2 py-1 rounded-full capitalize ${getRarityColor(nft.rarity).replace('bg-', 'text-').replace('/20', '')}`}>
                {nft.rarity}
              </span>
            </div>
            
            <p className="text-white/70 text-sm mb-4 line-clamp-2">{nft.description}</p>
            
            <div className="flex justify-between items-center text-xs text-white/60">
              <span>Earned: {new Date(nft.earnedDate).toLocaleDateString()}</span>
              <span className="capitalize">{nft.type}</span>
            </div>
          </div>
        ))}
      </div>

      {/* NFT Detail Modal */}
      {selectedNFT && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-effect rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="text-8xl mb-4">{selectedNFT.image}</div>
              <h2 className="text-2xl font-bold text-white mb-2">{selectedNFT.name}</h2>
              <span className={`text-sm px-3 py-1 rounded-full capitalize ${getRarityColor(selectedNFT.rarity).replace('bg-', 'text-').replace('/20', '')}`}>
                {selectedNFT.rarity}
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-white font-semibold mb-2">Description</h4>
                <p className="text-white/70 text-sm">{selectedNFT.description}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">Attributes</h4>
                <div className="space-y-2">
                  {Object.entries(selectedNFT.attributes).map(([key, value]) => (
                    <div key={key} className="flex justify-between bg-white/10 rounded-lg p-2">
                      <span className="text-white/70 text-sm capitalize">{key}</span>
                      <span className="text-white text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">Details</h4>
                <div className="bg-white/10 rounded-lg p-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Earned Date</span>
                    <span className="text-white">{new Date(selectedNFT.earnedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Type</span>
                    <span className="text-white capitalize">{selectedNFT.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Blockchain</span>
                    <span className="text-white">X Layer</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mb-4">
              <button className="flex-1 bg-primary hover:bg-primary/80 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Share size={16} />
                <span>Share</span>
              </button>
              <button className="flex-1 bg-secondary hover:bg-secondary/80 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Download size={16} />
                <span>Download</span>
              </button>
            </div>

            <button
              onClick={() => setSelectedNFT(null)}
              className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}