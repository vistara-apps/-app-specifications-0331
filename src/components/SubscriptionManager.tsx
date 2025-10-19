import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Crown, Check, Star, Shield, Zap, Gift } from 'lucide-react';

export default function SubscriptionManager() {
  const { subscription, upgradeSubscription } = useUser();
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      name: 'Free Explorer',
      price: 'Free',
      color: 'from-gray-500 to-gray-600',
      icon: Shield,
      features: [
        'Access to basic lessons',
        'Limited NFT rewards',
        '1 child profile',
        'Basic progress tracking',
      ],
      limitations: [
        'Limited daily lessons (5)',
        'No premium content',
        'Basic NFT collection',
      ]
    },
    {
      id: 'basic',
      name: 'Learning Champion',
      price: '$9.99/month',
      oktPrice: '25 OKB/month',
      color: 'from-blue-500 to-purple-600',
      icon: Star,
      popular: true,
      features: [
        'Unlimited lessons',
        'Enhanced NFT rewards',
        'Up to 3 child profiles',
        'Detailed progress analytics',
        'Offline content download',
        'Parent dashboard',
      ],
      newFeatures: [
        'Weekly challenges',
        'Interactive games',
      ]
    },
    {
      id: 'premium',
      name: 'Super Scholar',
      price: '$19.99/month',
      oktPrice: '50 OKB/month',
      color: 'from-yellow-500 to-orange-500',
      icon: Crown,
      features: [
        'Everything in Basic',
        'Exclusive rare NFTs',
        'Unlimited child profiles',
        'Advanced AI tutoring',
        'Custom learning paths',
        'Priority support',
        'Family sharing',
        'NFT marketplace access',
      ],
      newFeatures: [
        'Live tutoring sessions',
        'Custom NFT creation',
        'Advanced analytics',
      ]
    },
  ];

  const handleUpgrade = async (planId: string) => {
    if (planId === 'free') return;
    
    setLoading(planId);
    try {
      await createSession();
      upgradeSubscription(planId as 'basic' | 'premium');
      alert(`Successfully upgraded to ${planId} plan!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Subscription Manager</h1>
            <p className="text-white/70">Manage your EduQuest X subscription</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-secondary capitalize">{subscription.tier} Plan</div>
            {subscription.expiresAt && (
              <div className="text-sm text-white/70">
                Expires: {subscription.expiresAt.toLocaleDateString()}
              </div>
            )}
          </div>
        </div>

        {/* Current Plan Status */}
        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
              {subscription.tier === 'free' && <Shield className="text-secondary" size={20} />}
              {subscription.tier === 'basic' && <Star className="text-secondary" size={20} />}
              {subscription.tier === 'premium' && <Crown className="text-secondary" size={20} />}
            </div>
            <div>
              <h3 className="font-semibold text-white capitalize">{subscription.tier} Plan</h3>
              <p className="text-white/60 text-sm">
                {subscription.tier === 'free' && 'Limited access to content'}
                {subscription.tier === 'basic' && 'Full access to learning content'}
                {subscription.tier === 'premium' && 'Premium features and exclusive content'}
              </p>
            </div>
          </div>
          
          {subscription.tier !== 'free' && subscription.expiresAt && (
            <div className="text-sm text-white/70">
              Your subscription will renew on {subscription.expiresAt.toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Choose Your Plan</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isCurrentPlan = subscription.tier === plan.id;
            const isLoadingPlan = loading === plan.id;
            
            return (
              <div
                key={plan.id}
                className={`relative glass-effect rounded-2xl p-6 transition-all ${
                  plan.popular ? 'ring-2 ring-secondary scale-105' : ''
                } ${isCurrentPlan ? 'ring-2 ring-accent' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                {isCurrentPlan && (
                  <div className="absolute -top-3 right-4">
                    <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                      CURRENT
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-white">{plan.price}</div>
                    {plan.oktPrice && (
                      <div className="text-secondary text-sm font-medium">{plan.oktPrice}</div>
                    )}
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-white font-semibold mb-2 text-sm">Features included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <Check size={16} className="text-green-400 flex-shrink-0" />
                          <span className="text-white/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.newFeatures && plan.newFeatures.length > 0 && (
                    <div>
                      <h4 className="text-secondary font-semibold mb-2 text-sm flex items-center space-x-1">
                        <Zap size={14} />
                        <span>New features:</span>
                      </h4>
                      <ul className="space-y-2">
                        {plan.newFeatures.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2 text-sm">
                            <Gift size={16} className="text-secondary flex-shrink-0" />
                            <span className="text-white/80">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {plan.limitations && (
                    <div>
                      <h4 className="text-white/60 font-semibold mb-2 text-sm">Limitations:</h4>
                      <ul className="space-y-1">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="text-white/50 text-xs">
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={isCurrentPlan || isLoadingPlan}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                    isCurrentPlan
                      ? 'bg-white/20 text-white/60 cursor-not-allowed'
                      : plan.id === 'free'
                      ? 'bg-white/10 hover:bg-white/20 text-white'
                      : `bg-gradient-to-r ${plan.color} hover:scale-105 text-white shadow-lg`
                  } ${isLoadingPlan ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isLoadingPlan ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : isCurrentPlan ? (
                    'Current Plan'
                  ) : plan.id === 'free' ? (
                    'Downgrade'
                  ) : (
                    `Upgrade to ${plan.name}`
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Payment Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4">
            <h4 className="font-semibold text-white mb-2">Accepted Tokens</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                <span className="text-white text-sm">OKB (Recommended)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                <span className="text-white text-sm">USDT</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                <span className="text-white text-sm">USDC</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-xl p-4">
            <h4 className="font-semibold text-white mb-2">Network</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                <span className="text-white text-sm">X Layer Network</span>
              </div>
              <p className="text-white/60 text-xs">
                Low gas fees • Fast transactions • Secure payments
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            {
              q: "Can I change my plan anytime?",
              a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
            },
            {
              q: "What happens to my NFTs if I downgrade?",
              a: "All earned NFTs remain in your collection forever. You just won't earn new premium NFTs."
            },
            {
              q: "Is there a family discount?",
              a: "Premium plans include unlimited child profiles with family sharing features."
            },
            {
              q: "How secure are payments?",
              a: "All payments are processed on-chain using smart contracts on X Layer for maximum security."
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">{faq.q}</h4>
              <p className="text-white/70 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}