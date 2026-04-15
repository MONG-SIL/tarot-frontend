import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '../components/Button';
import { TarotCard as TarotCardComponent } from '../components/TarotCard';
import { TAROT_CARDS } from '../data/tarot';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

const CARDS_PER_PAGE = 10;
const TOTAL_PAGES = Math.ceil(TAROT_CARDS.length / CARDS_PER_PAGE);

export default function CardSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { question, category } = location.state || {};
  
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageDirection, setPageDirection] = useState<1 | -1>(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!question || !category) {
      navigate('/tarot/consultation');
    }
  }, [question, category, navigate]);

  const handleCardClick = (cardId: number) => {
    if (selectedCards.includes(cardId)) {
      setSelectedCards(selectedCards.filter(id => id !== cardId));
      setErrorMessage(null);
    } else if (selectedCards.length < 3) {
      setSelectedCards([...selectedCards, cardId]);
      setErrorMessage(null);
    } else {
      setErrorMessage('카드는 3장까지만 선택할 수 있어요.');
      window.setTimeout(() => setErrorMessage(null), 1800);
    }
  };

  const handleNext = () => {
    const cards = selectedCards.map(id => 
      TAROT_CARDS.find(card => card.id === id)!
    );
    
    const cardsWithOrientation = cards.map(card => ({
      ...card,
      isReversed: Math.random() > 0.5
    }));

    navigate('/tarot/result', {
      state: {
        question,
        category,
        cards: cardsWithOrientation
      }
    });
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setPageDirection(-1);
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < TOTAL_PAGES - 1) {
      setPageDirection(1);
      setCurrentPage(currentPage + 1);
    }
  };

  const startIndex = currentPage * CARDS_PER_PAGE;
  const endIndex = startIndex + CARDS_PER_PAGE;
  const currentCards = TAROT_CARDS.slice(startIndex, endIndex);

  if (!question || !category) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6 pb-32">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>돌아가기</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl text-white mb-3">
            카드를 선택하세요
          </h1>
          <p className="text-purple-300 mb-4">
            직관을 따라 3장의 카드를 골라주세요
          </p>
          
          {/* Selection Indicator */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i < selectedCards.length
                    ? 'bg-pink-400 scale-110'
                    : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          <div className="text-white/80">
            {selectedCards.length}/3 장 선택
          </div>
          {errorMessage && (
            <div className="mt-3 text-sm text-orange-200 bg-orange-500/15 border border-orange-400/30 rounded-xl px-4 py-2 inline-block">
              {errorMessage}
            </div>
          )}
        </div>

        {/* Page Indicator */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="text-white/60 text-sm">
              {currentPage + 1} / {TOTAL_PAGES} 페이지
            </span>
            <span className="text-purple-300 text-xs">
              (총 {TAROT_CARDS.length}장)
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="relative min-h-[400px] mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: pageDirection === 1 ? 18 : -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: pageDirection === 1 ? -18 : 18 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="grid grid-cols-5 gap-4"
            >
              {currentCards.map((card, index) => (
                <div key={card.id} className="flex justify-center">
                  <TarotCardComponent
                    isSelected={selectedCards.includes(card.id)}
                    onClick={() => handleCardClick(card.id)}
                    index={index}
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl transition-all
              ${currentPage === 0
                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                : 'bg-white/10 text-white hover:bg-white/20'
              }
            `}
          >
            <ChevronLeft size={20} />
            <span>이전</span>
          </button>

          {/* Page Dots */}
          <div className="flex gap-2">
            {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setPageDirection(i > currentPage ? 1 : -1);
                  setCurrentPage(i);
                }}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${i === currentPage
                    ? 'bg-purple-600 w-6'
                    : 'bg-white/30 hover:bg-white/50'
                  }
                `}
              />
            ))}
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === TOTAL_PAGES - 1}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl transition-all
              ${currentPage === TOTAL_PAGES - 1
                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                : 'bg-white/10 text-white hover:bg-white/20'
              }
            `}
          >
            <span>다음</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 to-transparent">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={handleNext}
            disabled={selectedCards.length !== 3}
            fullWidth
            className="text-lg py-4 shadow-xl"
          >
            선택
          </Button>
        </div>
      </div>
    </div>
  );
}