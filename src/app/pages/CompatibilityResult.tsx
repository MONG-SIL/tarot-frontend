import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Home, BookmarkPlus, Heart, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { useState } from 'react';
import { buildCompatibilityResult } from '../logic/scores';

export default function CompatibilityResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type, star1, star2 } = location.state || {};
  const [isSaved, setIsSaved] = useState(false);

  const compatibilityData = buildCompatibilityResult({
    type: 'star-star',
    star1,
    star2,
  });

  const handleSave = () => {
    const history = JSON.parse(localStorage.getItem('fortuneHistory') || '[]');
    const newEntry = {
      id: Date.now(),
      type: 'star-compatibility',
      date: new Date().toISOString(),
      data: { star1, star2 },
      result: compatibilityData
    };
    history.unshift(newEntry);
    localStorage.setItem('fortuneHistory', JSON.stringify(history));
    setIsSaved(true);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'from-pink-500 to-red-500';
    if (score >= 70) return 'from-purple-500 to-pink-500';
    return 'from-blue-500 to-purple-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/celebrity')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>뒤로</span>
        </button>

        {/* Match Info */}
        <div className="bg-gradient-to-br from-pink-600/50 to-purple-600/50 backdrop-blur-sm rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4 mb-4">
            <>
              <div className="text-center">
                <div className="text-4xl mb-1">{star1?.emoji || '⭐'}</div>
                <p className="text-white text-sm">{star1?.name || '스타1'}</p>
              </div>
              <div className="text-4xl">💕</div>
              <div className="text-center">
                <div className="text-4xl mb-1">{star2?.emoji || '⭐'}</div>
                <p className="text-white text-sm">{star2?.name || '스타2'}</p>
              </div>
            </>
          </div>
          <p className="text-white/80 text-center text-sm">궁합 분석 결과</p>
        </div>

        {/* 1. 궁합 점수 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 text-center">
          <div className="text-white/70 text-sm mb-2">궁합 점수</div>
          <div className={`text-7xl font-bold bg-gradient-to-r ${getScoreColor(compatibilityData.score)} bg-clip-text text-transparent mb-3`}>
            {compatibilityData.score}
          </div>
          <div className="inline-block px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full">
            <span className="text-white font-bold text-xl">{compatibilityData.grade}등급</span>
          </div>
          <div className="mt-4 flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Heart 
                key={i} 
                size={24}
                className={`${i < Math.floor(compatibilityData.score / 20) ? 'fill-pink-400 text-pink-400' : 'text-white/20'}`}
              />
            ))}
          </div>
        </div>

        {/* 2. 총평 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
          <h2 className="text-white text-lg mb-3 flex items-center gap-2">
            <span>💝</span>
            <span>총평</span>
          </h2>
          <p className="text-white/90 leading-relaxed">
            {compatibilityData.summary}
          </p>
        </div>

        {/* 2-1. 점수 산정 근거 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
          <h2 className="text-white text-lg mb-4 flex items-center gap-2">
            <span>🧮</span>
            <span>점수 산정 근거</span>
          </h2>
          <div className="space-y-3">
            {compatibilityData.breakdown
              .filter((item) => item.label !== '기본 점수')
              .map((item, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="text-white font-medium">{item.label}</div>
                  <div className="text-pink-300 font-bold">+{item.points}</div>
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
            점수는 최소 65점 이상이며, 동일한 조합이면 항상 같은 결과가 나옵니다.
          </p>
        </div>

        {/* 3. 케미 포인트 */}
        <div className="bg-gradient-to-br from-pink-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-pink-500/30">
          <h2 className="text-white text-lg mb-4 flex items-center gap-2">
            <span>✨</span>
            <span>케미 포인트</span>
          </h2>
          <div className="space-y-4">
            {compatibilityData.chemistryPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                <div className="text-2xl">{point.icon}</div>
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-1">{point.title}</h3>
                  <p className="text-white/70 text-sm">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. 주의 포인트 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
          <h2 className="text-white text-lg mb-4 flex items-center gap-2">
            <AlertCircle size={20} className="text-orange-400" />
            <span>주의 포인트</span>
          </h2>
          <div className="space-y-3">
            {compatibilityData.cautionPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-3 bg-orange-500/10 rounded-xl p-4 border border-orange-500/20">
                <div className="text-xl">{point.icon}</div>
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-1">{point.title}</h3>
                  <p className="text-white/70 text-sm">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 조언 */}
        <div className="bg-gradient-to-br from-purple-600/30 to-pink-600/30 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10">
          <h2 className="text-white text-lg mb-3 flex items-center gap-2">
            <span>💌</span>
            <span>조언</span>
          </h2>
          <p className="text-white/90 leading-relaxed text-sm">
            {compatibilityData.advice}
          </p>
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
            onClick={() => navigate('/celebrity')}
            variant="secondary"
            fullWidth
          >
            다시 분석하기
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