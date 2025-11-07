import { useState } from 'react';
import { X, Search, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface GiveRecognitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const badges = [
  { id: 1, label: 'Innovation', emoji: '💡', color: 'from-purple-500 to-purple-600' },
  { id: 2, label: 'Team Player', emoji: '🤝', color: 'from-green-500 to-green-600' },
  { id: 3, label: 'Customer First', emoji: '⭐', color: 'from-blue-500 to-blue-600' },
  { id: 4, label: 'Excellence', emoji: '🎯', color: 'from-yellow-500 to-orange-500' },
  { id: 5, label: 'Leadership', emoji: '👑', color: 'from-red-500 to-red-600' },
  { id: 6, label: 'Problem Solver', emoji: '🔧', color: 'from-cyan-500 to-cyan-600' },
];

const employees = [
  'Rohan Mehta',
  'Anjali Verma',
  'Vikram Singh',
  'Sneha Kapoor',
  'Arjun Desai',
  'Kavita Reddy',
  'Amit Patel',
  'Neha Gupta',
];

export function GiveRecognitionModal({ isOpen, onClose, onSuccess }: GiveRecognitionModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedBadge, setSelectedBadge] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [points, setPoints] = useState(5);
  const [showConfetti, setShowConfetti] = useState(false);

  const filteredEmployees = employees.filter(emp =>
    emp.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = () => {
    if (selectedEmployee && selectedBadge && message) {
      setShowConfetti(true);
      setTimeout(() => {
        onSuccess();
        resetForm();
      }, 2000);
    }
  };

  const resetForm = () => {
    setSearchTerm('');
    setSelectedEmployee('');
    setSelectedBadge(null);
    setMessage('');
    setPoints(5);
    setShowConfetti(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        {/* Confetti Animation */}
        <AnimatePresence>
          {showConfetti && (
            <motion.div
              className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  animate={{
                    x: Math.random() * 400 - 200,
                    y: Math.random() * 400 - 200,
                    opacity: 0,
                    rotate: Math.random() * 360,
                  }}
                  transition={{
                    duration: 1.5,
                    delay: Math.random() * 0.2,
                  }}
                >
                  {['🎉', '✨', '🎊', '⭐', '💫'][Math.floor(Math.random() * 5)]}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="bg-gradient-to-r from-[#F37021] to-orange-500 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h2 style={{ fontSize: '22px', fontWeight: '700' }}>
                  Give Recognition
                </h2>
                <p style={{ fontSize: '14px', opacity: 0.9 }}>
                  Make someone's day! ✨
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Employee Search */}
          <div>
            <label className="block text-gray-700 mb-2" style={{ fontWeight: '600' }}>
              Select Colleague
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F37021] focus:border-transparent"
              />
            </div>
            {searchTerm && filteredEmployees.length > 0 && (
              <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-40 overflow-y-auto">
                {filteredEmployees.map((emp) => (
                  <button
                    key={emp}
                    onClick={() => {
                      setSelectedEmployee(emp);
                      setSearchTerm(emp);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors"
                  >
                    {emp}
                  </button>
                ))}
              </div>
            )}
            {selectedEmployee && (
              <Badge className="mt-2 bg-[#F37021] text-white border-0">
                Selected: {selectedEmployee}
              </Badge>
            )}
          </div>

          {/* Badge Selection */}
          <div>
            <label className="block text-gray-700 mb-2" style={{ fontWeight: '600' }}>
              Choose Recognition Badge
            </label>
            <div className="grid grid-cols-3 gap-3">
              {badges.map((badge) => (
                <button
                  key={badge.id}
                  onClick={() => setSelectedBadge(badge.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedBadge === badge.id
                      ? `bg-gradient-to-r ${badge.color} text-white border-transparent shadow-md`
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{badge.emoji}</div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>
                    {badge.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 mb-2" style={{ fontWeight: '600' }}>
              Write Your Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 200))}
              placeholder="Share why they deserve recognition..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F37021] focus:border-transparent resize-none"
              rows={4}
            />
            <div className="text-right text-gray-500 mt-1" style={{ fontSize: '12px' }}>
              {message.length}/200
            </div>
          </div>

          {/* Points Slider */}
          <div>
            <label className="block text-gray-700 mb-2" style={{ fontWeight: '600' }}>
              Peer Points to Give: {points} 🪙
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-[#F37021]"
            />
            <div className="flex justify-between text-gray-500 mt-1" style={{ fontSize: '12px' }}>
              <span>1</span>
              <span>10</span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!selectedEmployee || !selectedBadge || !message}
            className="w-full py-6 bg-gradient-to-r from-[#F37021] to-orange-500 hover:from-orange-600 hover:to-orange-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span style={{ fontSize: '16px', fontWeight: '600' }}>
              Send Kudos 🎉
            </span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
