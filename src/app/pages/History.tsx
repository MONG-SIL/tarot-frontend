import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { ArrowLeft, Trash2, Calendar, Filter } from 'lucide-react';
import { CATEGORIES } from '../data/tarot';

interface SavedReading {
  id: number;
  date: string;
  question: string;
  category: string;
  cards: { id: number; name: string; isReversed: boolean }[];
  result: {
    summary: string;
    currentSituation: string;
    emotions: string;
    advice: string;
  };
}

interface SavedFortune {
  id: number;
  type: 'celebrity' | 'star-compatibility';
  date: string;
  celebrity?: any;
  data?: any;
  result: any;
}

interface SavedDailyTarot {
  id: number;
  type: 'tarot-daily';
  date: string;
  card: { id: number; nameKr: string; name: string };
  isReversed: boolean;
  meaning: string;
}

type FilterType = 'all' | 'tarot' | 'fortune' | 'compatibility';

export default function History() {
  const navigate = useNavigate();
  const [tarotReadings, setTarotReadings] = useState<SavedReading[]>([]);
  const [dailyTarotReadings, setDailyTarotReadings] = useState<SavedDailyTarot[]>([]);
  const [fortunes, setFortunes] = useState<SavedFortune[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    // Load tarot readings
    const savedTarot = localStorage.getItem('tarot_readings');
    if (savedTarot) {
      setTarotReadings(JSON.parse(savedTarot));
    }

    // Load daily tarot
    const savedDailyTarot = localStorage.getItem('tarot_daily_history');
    if (savedDailyTarot) {
      setDailyTarotReadings(JSON.parse(savedDailyTarot));
    }

    // Load fortunes
    const savedFortunes = localStorage.getItem('fortuneHistory');
    if (savedFortunes) {
      setFortunes(JSON.parse(savedFortunes));
    }
  };

  const handleDeleteTarot = (id: number) => {
    if (confirm('이 기록을 삭제하시겠습니까?')) {
      const updated = tarotReadings.filter(r => r.id !== id);
      setTarotReadings(updated);
      localStorage.setItem('tarot_readings', JSON.stringify(updated));
    }
  };

  const handleDeleteDailyTarot = (id: number) => {
    if (confirm('이 기록을 삭제하시겠습니까?')) {
      const updated = dailyTarotReadings.filter(r => r.id !== id);
      setDailyTarotReadings(updated);
      localStorage.setItem('tarot_daily_history', JSON.stringify(updated));
    }
  };

  const handleDeleteFortune = (id: number) => {
    if (confirm('이 기록을 삭제하시겠습니까?')) {
      const updated = fortunes.filter(f => f.id !== id);
      setFortunes(updated);
      localStorage.setItem('fortuneHistory', JSON.stringify(updated));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryInfo = (categoryId: string) => {
    return CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  };

  // Combine and sort all history
  const allHistory = [
    ...tarotReadings.map(r => ({ ...r, historyType: 'tarot' as const })),
    ...dailyTarotReadings.map(r => ({ ...r, historyType: 'tarot-daily' as const })),
    ...fortunes.map(f => ({ ...f, historyType: 
      f.type === 'celebrity' ? 'fortune' as const : 'compatibility' as const 
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Filter history
  const filteredHistory = allHistory.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'tarot') return item.historyType === 'tarot' || item.historyType === 'tarot-daily';
    return item.historyType === filter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tarot': return '✨';
      case 'tarot-daily': return '✨';
      case 'fortune': return '⭐';
      case 'compatibility': return '💕';
      default: return '🔮';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'tarot': return '타로';
      case 'tarot-daily': return '오늘의 운세';
      case 'fortune': return '연예인 운세';
      case 'compatibility': return '궁합';
      default: return '기록';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>홈으로</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl text-white mb-3">
            나의 운세 기록
          </h1>
          <p className="text-purple-300">
            지난 운세를 다시 확인하세요
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Filter size={18} className="text-white/60 flex-shrink-0" />
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              filter === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            전체
          </button>
          <button
            onClick={() => setFilter('tarot')}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              filter === 'tarot'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            ✨ 타로
          </button>
          <button
            onClick={() => setFilter('fortune')}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              filter === 'fortune'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            ⭐ 운세
          </button>
          <button
            onClick={() => setFilter('compatibility')}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              filter === 'compatibility'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            💕 궁합
          </button>
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔮</div>
            <p className="text-white/60 mb-8">
              아직 저장된 기록이 없어요
            </p>
            <Button onClick={() => navigate('/')}>
              운세 보러가기
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item) => {
              if (item.historyType === 'tarot') {
                const reading = item as SavedReading & { historyType: 'tarot' };
                const categoryInfo = getCategoryInfo(reading.category);
                
                return (
                  <div
                    key={`tarot-${reading.id}`}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-all"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{getTypeIcon('tarot')}</span>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-1 bg-purple-500/30 rounded text-white text-xs">
                              {getTypeName('tarot')}
                            </span>
                            <h3 className="text-white font-medium">
                              {categoryInfo.name}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 text-purple-300 text-sm">
                            <Calendar size={14} />
                            <span>{formatDate(reading.date)}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTarot(reading.id)}
                        className="text-white/40 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Question */}
                    <div className="mb-4">
                      <p className="text-white/90">
                        "{reading.question}"
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-purple-300 text-sm mb-2">⭐ 한 줄 요약</p>
                      <p className="text-white/80 text-sm">
                        {reading.result.summary}
                      </p>
                    </div>

                    {/* View Detail Button */}
                    <button
                      onClick={() => navigate('/tarot/result', { 
                        state: { 
                          question: reading.question,
                          category: reading.category,
                          cards: reading.cards 
                        }
                      })}
                      className="w-full mt-4 py-2 text-purple-300 hover:text-white transition-colors text-sm"
                    >
                      자세히 보기 →
                    </button>
                  </div>
                );
              } else if (item.historyType === 'tarot-daily') {
                const daily = item as SavedDailyTarot & { historyType: 'tarot-daily' };

                return (
                  <div
                    key={`tarot-daily-${daily.id}`}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{getTypeIcon('tarot-daily')}</span>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-1 bg-purple-500/30 rounded text-white text-xs">
                              {getTypeName('tarot-daily')}
                            </span>
                            <h3 className="text-white font-medium">
                              {daily.card.nameKr}
                              <span className="text-white/50 font-normal ml-2 text-sm">
                                ({daily.isReversed ? '역방향' : '정방향'})
                              </span>
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 text-purple-300 text-sm">
                            <Calendar size={14} />
                            <span>{formatDate(daily.date)}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteDailyTarot(daily.id)}
                        className="text-white/40 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-purple-300 text-sm mb-2">💫 오늘의 메시지</p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {daily.meaning}
                      </p>
                    </div>

                    <button
                      onClick={() => navigate('/tarot/daily')}
                      className="w-full mt-4 py-2 text-purple-300 hover:text-white transition-colors text-sm"
                    >
                      오늘의 운세 다시 보기 →
                    </button>
                  </div>
                );
              } else {
                const fortune = item as SavedFortune & { historyType: 'fortune' | 'compatibility' };
                
                return (
                  <div
                    key={`fortune-${fortune.id}`}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-all"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{getTypeIcon(item.historyType)}</span>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-1 rounded text-white text-xs ${
                              item.historyType === 'fortune' 
                                ? 'bg-pink-500/30' 
                                : 'bg-orange-500/30'
                            }`}>
                              {getTypeName(item.historyType)}
                            </span>
                            {fortune.type === 'celebrity' && fortune.celebrity && (
                              <h3 className="text-white font-medium">
                                {fortune.celebrity.name}
                              </h3>
                            )}
                            {fortune.type === 'star-compatibility' && fortune.data && (
                              <h3 className="text-white font-medium">
                                {fortune.data.star1?.name} & {fortune.data.star2?.name}
                              </h3>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-purple-300 text-sm">
                            <Calendar size={14} />
                            <span>{formatDate(fortune.date)}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteFortune(fortune.id)}
                        className="text-white/40 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Summary */}
                    <div className="bg-white/5 rounded-xl p-4">
                      {fortune.type === 'celebrity' ? (
                        <>
                          <p className="text-purple-300 text-sm mb-2">✨ 종합 운세</p>
                          <p className="text-white/80 text-sm">
                            {fortune.result.summary}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-purple-300 text-sm mb-2 flex items-center gap-2">
                            💕 궁합 점수: <span className="text-pink-400 font-bold">{fortune.result.score}점</span>
                          </p>
                          <p className="text-white/80 text-sm">
                            {fortune.result.summary}
                          </p>
                        </>
                      )}
                    </div>

                    {/* View Detail Button */}
                    <button
                      onClick={() => {
                        if (fortune.type === 'celebrity') {
                          navigate('/celebrity/fortune-result', { 
                            state: { 
                              type: 'celebrity',
                              celebrity: fortune.celebrity 
                            }
                          });
                        } else {
                          navigate('/celebrity/compatibility-result', { 
                            state: { type: 'star-star', ...fortune.data }
                          });
                        }
                      }}
                      className="w-full mt-4 py-2 text-purple-300 hover:text-white transition-colors text-sm"
                    >
                      자세히 보기 →
                    </button>
                  </div>
                );
              }
            })}
          </div>
        )}
      </div>
    </div>
  );
}
