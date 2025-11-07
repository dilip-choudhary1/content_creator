import { Gift, ShoppingBag, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface RedeemStoreProps {
  peerPoints: number;
}

const rewards = [
  {
    id: 1,
    name: 'ICICI Merchandise Bundle',
    description: 'Premium notebook, pen set, and coffee mug',
    points: 50,
    image: '🎁',
    category: 'Merchandise',
    available: true,
  },
  {
    id: 2,
    name: 'Professional Development Course',
    description: 'Access to premium online courses (Coursera/LinkedIn Learning)',
    points: 150,
    image: '📚',
    category: 'Learning',
    available: true,
  },
  {
    id: 3,
    name: 'Wellness Package',
    description: 'Gym membership voucher for 3 months',
    points: 200,
    image: '🧘',
    category: 'Wellness',
    available: true,
  },
  {
    id: 4,
    name: 'Tech Gadget',
    description: 'Wireless earbuds or portable speaker',
    points: 180,
    image: '🎧',
    category: 'Electronics',
    available: true,
  },
  {
    id: 5,
    name: 'Food & Beverage Vouchers',
    description: '₹2000 vouchers for popular restaurants',
    points: 100,
    image: '🍽️',
    category: 'F&B',
    available: true,
  },
  {
    id: 6,
    name: 'Extra Day Off',
    description: 'One additional paid leave day',
    points: 250,
    image: '🏖️',
    category: 'Time Off',
    available: true,
  },
  {
    id: 7,
    name: 'Shopping Vouchers',
    description: '₹3000 Amazon/Flipkart gift card',
    points: 120,
    image: '🛍️',
    category: 'Shopping',
    available: true,
  },
  {
    id: 8,
    name: 'Leadership Workshop',
    description: 'Exclusive 2-day leadership training',
    points: 300,
    image: '👔',
    category: 'Learning',
    available: false,
  },
  {
    id: 9,
    name: 'ICICI Premium Backpack',
    description: 'High-quality laptop backpack',
    points: 80,
    image: '🎒',
    category: 'Merchandise',
    available: true,
  },
];

export function RedeemStore({ peerPoints }: RedeemStoreProps) {
  const canAfford = (points: number) => peerPoints >= points;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-800 mb-2 flex items-center gap-3" style={{ fontSize: '28px', fontWeight: '700' }}>
          <Gift className="w-8 h-8 text-[#F37021]" />
          Redeem Store 🎁
        </h1>
        <p className="text-gray-600">
          Turn your points into amazing rewards
        </p>
      </div>

      {/* Points Balance Card */}
      <div className="bg-gradient-to-r from-[#F37021] to-orange-500 rounded-xl shadow-lg p-6 mb-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="mb-1" style={{ fontSize: '14px', opacity: 0.9 }}>
              Your Available Balance
            </p>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: '42px', fontWeight: '700' }}>{peerPoints}</span>
              <span className="text-3xl">🪙</span>
            </div>
          </div>
          <div className="text-right">
            <ShoppingBag className="w-16 h-16 opacity-20" />
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['All', 'Merchandise', 'Learning', 'Wellness', 'Electronics', 'F&B', 'Shopping'].map((category) => (
          <button
            key={category}
            className="px-4 py-2 bg-white border border-orange-200 rounded-lg hover:bg-orange-50 hover:border-[#F37021] transition-all whitespace-nowrap"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map((reward, index) => {
          const affordable = canAfford(reward.points);
          
          return (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden transition-all ${
                affordable
                  ? 'border-orange-200 hover:border-[#F37021] hover:shadow-lg'
                  : 'border-gray-200 opacity-60'
              }`}
            >
              {/* Image Section */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 flex items-center justify-center relative">
                <div className="text-7xl">{reward.image}</div>
                {!reward.available && (
                  <Badge className="absolute top-3 right-3 bg-gray-600 text-white border-0">
                    Out of Stock
                  </Badge>
                )}
                <Badge className="absolute top-3 left-3 bg-white text-gray-700 border-0">
                  {reward.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-gray-800 mb-2" style={{ fontWeight: '700' }}>
                  {reward.name}
                </h3>
                <p className="text-gray-600 mb-4" style={{ fontSize: '14px' }}>
                  {reward.description}
                </p>

                {/* Points and Action */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-[#F37021]" style={{ fontSize: '24px', fontWeight: '700' }}>
                      {reward.points}
                    </span>
                    <span className="text-xl">🪙</span>
                  </div>
                  
                  <Button
                    disabled={!affordable || !reward.available}
                    className={`${
                      affordable && reward.available
                        ? 'bg-[#F37021] hover:bg-orange-600 text-white'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {!reward.available ? 'Unavailable' : affordable ? 'Redeem' : 'Not Enough'}
                  </Button>
                </div>

                {/* Progress Bar */}
                {!affordable && reward.available && (
                  <div className="mt-3">
                    <div className="bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#F37021] h-full"
                        style={{ width: `${Math.min((peerPoints / reward.points) * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-gray-500 mt-1 text-right" style={{ fontSize: '11px' }}>
                      {reward.points - peerPoints} more points needed
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-start gap-4">
        <div className="text-3xl">ℹ️</div>
        <div>
          <h4 className="text-gray-800 mb-1" style={{ fontWeight: '600' }}>
            How Redemption Works
          </h4>
          <p className="text-gray-600" style={{ fontSize: '14px' }}>
            Once you redeem a reward, it will be processed within 3-5 business days. You'll receive an email confirmation with further details. Points are deducted immediately upon redemption.
          </p>
        </div>
      </div>
    </div>
  );
}
