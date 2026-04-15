import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Home, BookmarkPlus } from 'lucide-react';
import { Button } from '../components/Button';
import { useState, useEffect } from 'react';
import { buildCelebrityFortune } from '../logic/scores';

export default function CelebrityResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const { celebrity } = location.state || {};
  const [isSaved, setIsSaved] = useState(false);

  const fortuneData = celebrity ? buildCelebrityFortune(celebrity) : null;

  const handleSave = () => {
    const history = JSON.parse(localStorage.getItem('fortuneHistory') || '[]');
    const newEntry = {
      id: Date.now(),
      type: 'celebrity',
      date: new Date().toISOString(),
      celebrity: celebrity,
      result: fortuneData
    };
    history.unshift(newEntry);
    localStorage.setItem('fortuneHistory', JSON.stringify(history));
    setIsSaved(true);
  };

  useEffect(() => {
    if (!celebrity) navigate('/celebrity/stars');
  }, [celebrity, navigate]);

  if (!fortuneData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/celebrity/stars')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>뒤로</span>
        </button>

        {/* Celebrity Info */}
        <div className="bg-gradient-to-br from-purple-600/50 to-pink-600/50 backdrop-blur-sm rounded-3xl p-6 mb-6 text-center">
          <div className="text-5xl mb-3">{celebrity?.emoji || '⭐'}</div>
          <h1 className="text-2xl text-white mb-1">{celebrity?.name || '스타'}</h1>
          <p className="text-white/80 text-sm">오늘의 운세</p>
        </div>

        {/* Overall Score */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 text-center">
          <div className="text-white/70 text-sm mb-2">종합 운세</div>
          <div className="text-6xl font-bold text-white mb-2">{fortuneData.overall}</div>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-2xl ${i < Math.floor(fortuneData.overall / 20) ? 'opacity-100' : 'opacity-30'}`}>
                ⭐
              </span>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
          <h2 className="text-white text-lg mb-3 flex items-center gap-2">
            <span>✨</span>
            <span>오늘의 한마디</span>
          </h2>
          <p className="text-white/80 leading-relaxed">
            {fortuneData.summary}
          </p>
        </div>

        {/* 점수 산정 근거 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
          <h2 className="text-white text-lg mb-4 flex items-center gap-2">
            <span>🧮</span>
            <span>점수 산정 근거</span>
          </h2>
          <div className="space-y-3">
            {fortuneData.breakdown
              .filter((item) => item.label !== '기본 점수')
              .map((item, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="text-white font-medium">{item.label}</div>
                  <div className="text-purple-300 font-bold">+{item.points}</div>
                </div>
                {item.note && (
                  <p className="text-white/60 text-sm mt-2 leading-relaxed">
                    {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="text-white/50 text-xs mt-4 leading-relaxed">
            점수는 최소 65점 이상이며, 날짜가 바뀌면 오늘의 흐름이 함께 갱신됩니다.
          </p>
        </div>

        {/* Detailed Fortune */}
        <div className="space-y-4 mb-6">
          {fortuneData.details.map((detail, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-medium">{detail.title}</h3>
                <div className="flex items-center gap-2">
                  <div className="text-purple-300 font-bold">{detail.score}</div>
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                      style={{ width: `${detail.score}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-white/70 text-sm">{detail.content}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <Button
            onClick={handleSave}
            fullWidth
            className="text-lg py-4"
            disabled={isSaved}
          >
            <BookmarkPlus size={20} className="mr-2" />
            {isSaved ? '저장 완료' : '결과 저장하기'}
          </Button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            <Home size={20} className="text-white" />
            <span className="text-white">홈으로</span>
          </button>
        </div>

        {/* Navigation Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => navigate('/celebrity/stars')}
            variant="secondary"
            fullWidth
          >
            다른 스타 보기
          </Button>
          <Button
            onClick={() => navigate('/history')}
            variant="secondary"
            fullWidth
          >
            기록 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
