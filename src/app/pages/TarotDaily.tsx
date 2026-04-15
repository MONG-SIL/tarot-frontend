import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { Home } from 'lucide-react';
import { Button } from '../components/Button';
import { TarotCard } from '../components/TarotCard';
import { TAROT_CARDS } from '../data/tarot';

export default function TarotDaily() {
  const navigate = useNavigate();
  const [selectedCard, setSelectedCard] = useState<typeof TAROT_CARDS[0] | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isReversed, setIsReversed] = useState(false);

  const handleDrawCard = () => {
    // Random card selection
    const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
    const card = TAROT_CARDS[randomIndex];
    const reversed = Math.random() > 0.5;
    
    setSelectedCard(card);
    setIsReversed(reversed);
    setIsRevealed(true);
  };

  const handleSave = () => {
    if (!selectedCard) return;

    const result = {
      id: Date.now(),
      type: 'tarot-daily',
      date: new Date().toISOString(),
      card: {
        id: selectedCard.id,
        nameKr: selectedCard.nameKr,
        name: selectedCard.name,
      },
      isReversed,
      meaning: isReversed ? selectedCard.reversed : selectedCard.upright
    };

    // Save to localStorage
    const history = JSON.parse(localStorage.getItem('tarot_daily_history') || '[]');
    history.unshift(result);
    localStorage.setItem('tarot_daily_history', JSON.stringify(history.slice(0, 50)));

    navigate('/history');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A1A2E] to-[#3A0CA3] p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <Home size={20} />
          <span>홈으로</span>
        </motion.button>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-5xl mb-4">✨</div>
          <h1 className="text-3xl text-white mb-2">
            오늘의 운세
          </h1>
          <p className="text-[#C8B6FF]">
            {new Date().toLocaleDateString('ko-KR', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </motion.div>

        {/* Card Drawing Area */}
        <AnimatePresence mode="wait">
          {!selectedCard ? (
            <motion.div
              key="draw"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-12"
            >
              <div className="mb-8">
                <div className="w-32 h-48 mx-auto bg-gradient-to-br from-[#5B3EFF] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-2xl">
                  <div className="text-6xl">🔮</div>
                </div>
              </div>
              <p className="text-white/70 mb-6">
                마음을 편안하게 하고<br />
                버튼을 눌러 오늘의 카드를 뽑아보세요
              </p>
              <Button onClick={handleDrawCard} className="text-lg py-4 px-8">
                카드 뽑기
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-6"
            >
              {/* Card Display */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: isRevealed ? 180 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <TarotCard isSelected={true} />
                </motion.div>
              </div>

              {/* Card Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
              >
                <div className="text-center mb-4">
                  <div className="inline-block px-3 py-1 bg-[#5B3EFF]/30 rounded-full text-sm text-[#C8B6FF] mb-2">
                    {isReversed ? '역방향' : '정방향'}
                  </div>
                  <h2 className="text-2xl text-white mb-1">
                    {selectedCard.nameKr}
                  </h2>
                  <p className="text-white/60 text-sm">{selectedCard.name}</p>
                </div>

                <div className="border-t border-white/20 pt-4">
                  <h3 className="text-white/80 text-sm mb-2">💫 오늘의 메시지</h3>
                  <p className="text-white leading-relaxed">
                    {isReversed ? selectedCard.reversed : selectedCard.upright}
                  </p>
                </div>
              </motion.div>

              {/* Actions */}
              <Button onClick={handleSave} fullWidth>
                저장하기
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-white/50 text-sm"
        >
          하루에 한 번, 당신의 운명을 확인하세요
        </motion.div>
      </div>
    </div>
  );
}
