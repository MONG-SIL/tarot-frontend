import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { CATEGORIES, type CategoryId } from '../data/tarot';

export default function TarotConsultation() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  const handleNext = () => {
    if (selectedCategory) {
      navigate('/tarot/card-selection', {
        state: {
          category: selectedCategory,
          question: `${CATEGORIES.find(c => c.id === selectedCategory)?.name}에 대한 질문`
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>뒤로</span>
        </button>

        {/* Title */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🔮</div>
          <h1 className="text-3xl text-white mb-2">
            타로 상담
          </h1>
          <p className="text-purple-300">
            카테고리를 선택하세요
          </p>
        </div>

        {/* Category Selection */}
        <div className="mb-8">
          <h2 className="text-white mb-4 text-lg">카테고리 선택</h2>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  p-4 rounded-xl transition-all text-left
                  ${selectedCategory === category.id
                    ? 'bg-purple-600 shadow-lg scale-105'
                    : 'bg-white/10 hover:bg-white/20'
                  }
                `}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <div className="text-white">{category.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <Button
            onClick={handleNext}
            disabled={!selectedCategory}
            fullWidth
            className="text-lg py-4"
          >
            선택
          </Button>
        </div>
      </div>
    </div>
  );
}
