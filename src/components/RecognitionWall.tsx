import { Heart, MessageCircle, Award, Plus } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

interface RecognitionWallProps {
  onGiveRecognition: () => void;
}

const recognitions = [
  {
    id: 1,
    employee: 'Rohan Mehta',
    department: 'SME Lending',
    avatar: '👨‍💼',
    message: 'Kudos to Rohan for resolving the SME loan issue on time! His quick thinking saved the client relationship.',
    hashtags: ['#TeamPlayer', '#Innovation'],
    badge: 'Customer First',
    badgeColor: 'from-blue-500 to-blue-600',
    points: 8,
    reactions: 24,
    comments: 5,
    time: '2 hours ago'
  },
  {
    id: 2,
    employee: 'Anjali Verma',
    department: 'Digital Banking',
    avatar: '👩‍💻',
    message: 'Anjali led the mobile app feature launch with precision and creativity. The customer feedback has been amazing!',
    hashtags: ['#Leadership', '#Innovation'],
    badge: 'Innovation Champion',
    badgeColor: 'from-purple-500 to-purple-600',
    points: 10,
    reactions: 31,
    comments: 8,
    time: '5 hours ago'
  },
  {
    id: 3,
    employee: 'Vikram Singh',
    department: 'Branch Operations',
    avatar: '👨‍💼',
    message: 'Vikram stayed late to help onboard the new team members. True team spirit!',
    hashtags: ['#TeamPlayer', '#Dedication'],
    badge: 'Team Spirit',
    badgeColor: 'from-green-500 to-green-600',
    points: 7,
    reactions: 19,
    comments: 3,
    time: '1 day ago'
  },
  {
    id: 4,
    employee: 'Sneha Kapoor',
    department: 'Risk Management',
    avatar: '👩‍💼',
    message: 'Sneha identified a critical compliance gap and proposed an elegant solution. Great work!',
    hashtags: ['#ProblemSolver', '#Excellence'],
    badge: 'Excellence',
    badgeColor: 'from-yellow-500 to-orange-500',
    points: 9,
    reactions: 28,
    comments: 6,
    time: '1 day ago'
  },
  {
    id: 5,
    employee: 'Arjun Desai',
    department: 'Customer Service',
    avatar: '👨‍💼',
    message: 'Arjun resolved 50+ customer queries today with a smile. Customer satisfaction at its best!',
    hashtags: ['#CustomerFirst', '#Dedication'],
    badge: 'Customer First',
    badgeColor: 'from-blue-500 to-blue-600',
    points: 8,
    reactions: 22,
    comments: 4,
    time: '2 days ago'
  },
];

export function RecognitionWall({ onGiveRecognition }: RecognitionWallProps) {
  const [reactions, setReactions] = useState<Record<number, number>>(
    recognitions.reduce((acc, r) => ({ ...acc, [r.id]: r.reactions }), {})
  );
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const handleLike = (id: number) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
    setReactions(prev => ({
      ...prev,
      [id]: prev[id] + (liked[id] ? -1 : 1)
    }));
  };

  return (
    <div className="flex-1 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-gray-800 mb-2" style={{ fontSize: '28px', fontWeight: '700' }}>
          Recognition Wall 🧱
        </h1>
        <p className="text-gray-600">
          Celebrate your colleagues and spread positivity
        </p>
      </div>

      <div className="space-y-4 pb-20">
        {recognitions.map((recognition, index) => (
          <motion.div
            key={recognition.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#F37021] to-[#70193D] rounded-full flex items-center justify-center text-2xl">
                  {recognition.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-gray-800" style={{ fontWeight: '600' }}>
                      {recognition.employee}
                    </h3>
                    <Badge className={`bg-gradient-to-r ${recognition.badgeColor} text-white border-0 text-xs`}>
                      <Award className="w-3 h-3 mr-1" />
                      {recognition.badge}
                    </Badge>
                  </div>
                  <p className="text-gray-500" style={{ fontSize: '13px' }}>
                    {recognition.department} • {recognition.time}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[#F37021]">
                  <span style={{ fontWeight: '700' }}>+{recognition.points}</span>
                  <span>🪙</span>
                </div>
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-3">
                {recognition.message}
              </p>

              {/* Hashtags */}
              <div className="flex gap-2 mb-4">
                {recognition.hashtags.map(tag => (
                  <span key={tag} className="text-[#F37021] bg-orange-50 px-3 py-1 rounded-full" style={{ fontSize: '13px' }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                <button
                  onClick={() => handleLike(recognition.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                    liked[recognition.id]
                      ? 'bg-red-50 text-red-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked[recognition.id] ? 'fill-red-600' : ''}`} />
                  <span style={{ fontSize: '14px' }}>{reactions[recognition.id]}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-all">
                  <MessageCircle className="w-4 h-4" />
                  <span style={{ fontSize: '14px' }}>{recognition.comments}</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action Button */}
      <motion.button
        onClick={onGiveRecognition}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-[#F37021] to-orange-500 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Plus className="w-8 h-8" />
      </motion.button>
    </div>
  );
}
