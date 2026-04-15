import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Button } from '../components/Button';
import { ResultBox } from '../components/ResultBox';
import { TarotCard as TarotCardComponent } from '../components/TarotCard';
import { Loading } from '../components/Loading';
import { TarotCard } from '../data/tarot';
import { Save, Home, RotateCcw } from 'lucide-react';

interface CardWithOrientation extends TarotCard {
  isReversed: boolean;
}

interface ReadingResult {
  summary: string;
  currentSituation: string;
  emotions: string;
  advice: string;
}

export default function TarotResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const { question, category, cards } = location.state as {
    question: string;
    category: string;
    cards: CardWithOrientation[];
  } || {};

  const [isLoading, setIsLoading] = useState(true);
  const [result, setResult] = useState<ReadingResult | null>(null);
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    if (!question || !category || !cards) {
      navigate('/');
      return;
    }

    // Simulate AI interpretation (2-3 seconds)
    setTimeout(() => {
      const interpretation = generateInterpretation(cards, question, category);
      setResult(interpretation);
      setIsLoading(false);
      setTimeout(() => setShowCards(true), 500);
    }, 2500);
  }, [question, category, cards, navigate]);

  const generateInterpretation = (
    cards: CardWithOrientation[],
    question: string,
    category: string
  ): ReadingResult => {
    // Simple interpretation based on cards
    const meanings = cards.map(card => 
      card.isReversed ? card.reversed : card.upright
    );

    return {
      summary: generateSummary(cards, category),
      currentSituation: generateCurrentSituation(cards[0], meanings[0]),
      emotions: generateEmotions(cards[1], meanings[1]),
      advice: generateAdvice(cards[2], meanings[2])
    };
  };

  const generateSummary = (cards: CardWithOrientation[], category: string): string => {
    const firstCard = cards[0];
    const summaries: Record<string, string[]> = {
      love: [
        '새로운 관계의 시작이 보입니다.',
        '현재의 관계에서 중요한 결정의 시기입니다.',
        '감정의 균형을 찾아가는 과정입니다.'
      ],
      career: [
        '새로운 기회가 찾아올 조짐이 있습니다.',
        '현재의 노력이 곧 결실을 맺을 것입니다.',
        '변화를 받아들일 준비를 하세요.'
      ],
      wealth: [
        '재물운이 상승하는 흐름입니다.',
        '신중한 판단이 필요한 시기입니다.',
        '장기적인 안목으로 접근하세요.'
      ],
      health: [
        '몸과 마음의 균형에 집중하세요.',
        '휴식이 필요한 시기입니다.',
        '긍정적인 에너지가 충만합니다.'
      ],
      daily: [
        '오늘은 특별한 하루가 될 것입니다.',
        '작은 변화가 큰 기쁨을 가져올 거예요.',
        '주변 사람들과의 관계에 주목하세요.'
      ]
    };

    const categoryKey = category as keyof typeof summaries;
    const options = summaries[categoryKey] || summaries.daily;
    return options[Math.floor(Math.random() * options.length)];
  };

  const generateCurrentSituation = (card: CardWithOrientation, meaning: string): string => {
    return `${card.nameKr} 카드가 나타났습니다. ${meaning}의 에너지가 현재 당신을 둘러싸고 있어요. 이 시기는 ${card.isReversed ? '조심스럽게 접근해야 할' : '긍정적으로 받아들일 수 있는'} 때입니다. 지금까지의 노력과 선택들이 점차 그 모습을 드러내고 있으며, 당신이 걸어온 길이 앞으로의 방향을 암시하고 있습니다.`;
  };

  const generateEmotions = (card: CardWithOrientation, meaning: string): string => {
    return `감정적으로 ${meaning}의 상태를 경험하고 계실 거예요. ${card.nameKr}는 당신의 내면에서 일어나는 변화를 상징합니다. 이러한 감정들을 부정하지 말고, 있는 그대로 받아들이는 것이 중요합니다. 스스로에게 솔직해지는 시간을 가져보세요.`;
  };

  const generateAdvice = (card: CardWithOrientation, meaning: string): string => {
    return `앞으로 ${meaning}의 태도를 가지고 나아가시길 권해드립니다. ${card.nameKr}가 주는 메시지는 당신이 어떤 선택을 해야 할지 이미 마음속에 알고 있다는 것입니다. 직관을 믿으세요. 때로는 논리적인 판단보다 내면의 목소리를 따르는 것이 더 나은 결과를 가져올 수 있습니다.`;
  };

  const handleSave = () => {
    if (!result) return;

    const reading = {
      id: Date.now(),
      date: new Date().toISOString(),
      question,
      category,
      cards: cards.map(c => ({ id: c.id, name: c.nameKr, isReversed: c.isReversed })),
      result
    };

    const saved = localStorage.getItem('tarot_readings');
    const readings = saved ? JSON.parse(saved) : [];
    readings.unshift(reading);
    localStorage.setItem('tarot_readings', JSON.stringify(readings));

    alert('결과가 저장되었습니다! 📝');
  };

  if (isLoading || !result) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A1A2E] to-[#3A0CA3] p-6 pb-32">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-8"
        >
          <h1 className="text-3xl text-white mb-3">
            해석 결과
          </h1>
          <p className="text-[#C8B6FF]">
            {question}
          </p>
        </div>

        {/* Selected Cards */}
        {showCards && (
          <div
            className="flex justify-center gap-4 mb-8"
          >
            {cards.map((card, index) => (
              <TarotCardComponent
                key={card.id}
                card={card}
                isRevealed={true}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Results */}
        <div className="space-y-4 mb-8">
          <ResultBox
            icon="⭐"
            title="한 줄 요약"
            content={result.summary}
            delay={0.2}
          />
          <ResultBox
            icon="📌"
            title="현재 상황"
            content={result.currentSituation}
            delay={0.4}
          />
          <ResultBox
            icon="💭"
            title="감정 상태"
            content={result.emotions}
            delay={0.6}
          />
          <ResultBox
            icon="💡"
            title="조언"
            content={result.advice}
            delay={0.8}
          />
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div
        className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1A1A2E] to-transparent"
      >
        <div className="max-w-2xl mx-auto grid grid-cols-3 gap-3">
          <Button
            onClick={handleSave}
            variant="secondary"
            className="text-sm py-3"
          >
            <Save size={18} className="inline mr-1" />
            저장
          </Button>
          <Button
            onClick={() => navigate('/tarot/consultation')}
            variant="secondary"
            className="text-sm py-3"
          >
            <RotateCcw size={18} className="inline mr-1" />
            다시하기
          </Button>
          <Button
            onClick={() => navigate('/')}
            className="text-sm py-3"
          >
            <Home size={18} className="inline mr-1" />
            홈으로
          </Button>
        </div>
      </div>
    </div>
  );
}
