import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Plus, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '../components/Button';
import { CelebritySelectModal } from '../components/CelebritySelectModal';
import { Celebrity, getTrendingCelebrities } from '../data/celebrities';

export default function CelebrityCompare() {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedStar = location.state?.preSelectedStar;
  
  const [selectedStar1, setSelectedStar1] = useState<Celebrity | null>(preSelectedStar || null);
  const [selectedStar2, setSelectedStar2] = useState<Celebrity | null>(null);
  const [modalType, setModalType] = useState<'star1' | 'star2' | null>(null);

  const trendingStars = getTrendingCelebrities(6);

  const handleAnalyze = () => {
    if (selectedStar1 && selectedStar2) {
      navigate('/celebrity/compatibility-result', {
        state: {
          type: 'star-star',
          star1: selectedStar1,
          star2: selectedStar2
        }
      });
    }
  };

  const openModal = (type: 'star1' | 'star2') => {
    setModalType(type);
  };

  const handleSelectStar = (celebrity: Celebrity) => {
    if (modalType === 'star1') {
      setSelectedStar1(celebrity);
    } else if (modalType === 'star2') {
      setSelectedStar2(celebrity);
    }
  };

  const handleQuickSelect = (star: Celebrity, type: 'star1' | 'star2') => {
    if (type === 'star1') {
      setSelectedStar1(star);
    } else {
      setSelectedStar2(star);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>뒤로</span>
        </button>

        {/* Title */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">💫</div>
          <h1 className="text-3xl text-white mb-3">
            스타+스타 궁합
          </h1>
          <p className="text-purple-300 text-lg">
            두 연예인의 케미를 확인해보세요
          </p>
          <p className="text-white/60 text-sm mt-2">
            500명+ 연예인 데이터베이스
          </p>
        </div>

        {/* Quick Select Section */}
        {!selectedStar1 || !selectedStar2 ? (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={20} className="text-pink-400" />
              <h3 className="text-white font-medium">지금 많이 찾는 스타</h3>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
              {trendingStars.map((star) => (
                <button
                  key={star.id}
                  onClick={() => {
                    if (!selectedStar1) {
                      handleQuickSelect(star, 'star1');
                    } else if (!selectedStar2 && selectedStar1.id !== star.id) {
                      handleQuickSelect(star, 'star2');
                    }
                  }}
                  disabled={selectedStar1?.id === star.id || selectedStar2?.id === star.id}
                  className={`bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl p-3 hover:from-purple-600/40 hover:to-pink-600/40 transition-all hover:scale-105 text-center border border-purple-500/30 ${
                    (selectedStar1?.id === star.id || selectedStar2?.id === star.id) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="w-14 h-14 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl mb-2">
                    {star.emoji}
                  </div>
                  <p className="text-white text-xs font-medium truncate">
                    {star.name}
                  </p>
                </button>
              ))}
            </div>
            <p className="text-white/60 text-sm text-center">
              또는 아래에서 직접 선택하세요
            </p>
          </div>
        ) : null}

        {/* Selection Slots */}
        <div className="space-y-6 mb-8">
          {/* Star 1 Slot */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border-2 border-dashed border-white/20 hover:border-purple-500/50 transition-all">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">⭐</span>
              <h2 className="text-white font-medium">첫 번째 스타</h2>
            </div>
            
            {selectedStar1 ? (
              <button
                onClick={() => openModal('star1')}
                className="w-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl p-6 hover:from-purple-600/40 hover:to-pink-600/40 transition-all border border-purple-500/30"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-4xl">
                    {selectedStar1.emoji}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-white text-lg font-medium mb-1">
                      {selectedStar1.name}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {selectedStar1.category}
                    </p>
                    {selectedStar1.group && (
                      <p className="text-white/50 text-xs mt-1">
                        {selectedStar1.group}
                      </p>
                    )}
                  </div>
                  <div className="text-white/40">
                    <Sparkles size={20} />
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={() => openModal('star1')}
                className="w-full bg-white/10 hover:bg-white/15 rounded-2xl p-8 transition-all border-2 border-dashed border-white/20 hover:border-purple-500/50"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <Plus size={28} className="text-white/60" />
                  </div>
                  <p className="text-white/80">스타를 선택해주세요</p>
                  <p className="text-white/50 text-sm">탭하여 검색하기</p>
                </div>
              </button>
            )}
          </div>

          {/* VS Divider */}
          <div className="flex items-center justify-center -my-3">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-xl border-4 border-slate-900 relative z-10">
              <span className="text-white font-bold text-lg">VS</span>
            </div>
          </div>

          {/* Star 2 Slot */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border-2 border-dashed border-white/20 hover:border-pink-500/50 transition-all">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">⭐</span>
              <h2 className="text-white font-medium">두 번째 스타</h2>
            </div>
            
            {selectedStar2 ? (
              <button
                onClick={() => openModal('star2')}
                className="w-full bg-gradient-to-br from-pink-600/30 to-orange-600/30 rounded-2xl p-6 hover:from-pink-600/40 hover:to-orange-600/40 transition-all border border-pink-500/30"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-4xl">
                    {selectedStar2.emoji}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-white text-lg font-medium mb-1">
                      {selectedStar2.name}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {selectedStar2.category}
                    </p>
                    {selectedStar2.group && (
                      <p className="text-white/50 text-xs mt-1">
                        {selectedStar2.group}
                      </p>
                    )}
                  </div>
                  <div className="text-white/40">
                    <Sparkles size={20} />
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={() => openModal('star2')}
                className="w-full bg-white/10 hover:bg-white/15 rounded-2xl p-8 transition-all border-2 border-dashed border-white/20 hover:border-pink-500/50"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <Plus size={28} className="text-white/60" />
                  </div>
                  <p className="text-white/80">스타를 선택해주세요</p>
                  <p className="text-white/50 text-sm">탭하여 검색하기</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Info Box */}
        {(!selectedStar1 || !selectedStar2) && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div className="flex-1">
                <p className="text-white/90 text-sm leading-relaxed">
                  두 스타를 선택하면 생년월일 기반으로 궁합을 분석해드려요
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Button
          onClick={handleAnalyze}
          disabled={!selectedStar1 || !selectedStar2}
          fullWidth
          className="text-lg py-5 shadow-xl"
        >
          {!selectedStar1 || !selectedStar2 ? (
            '두 스타를 모두 선택해주세요'
          ) : (
            <>
              <Sparkles size={20} className="mr-2" />
              궁합 분석하기
            </>
          )}
        </Button>

        {/* 선택된 정보 미리보기 */}
        {selectedStar1 && selectedStar2 && (
          <div className="mt-6 bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <p className="text-white/70 text-sm text-center mb-4">
              선택된 궁합
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="text-3xl mb-1">{selectedStar1.emoji}</div>
                <p className="text-white text-sm font-medium">{selectedStar1.name}</p>
              </div>
              <div className="text-3xl">💕</div>
              <div className="text-center">
                <div className="text-3xl mb-1">{selectedStar2.emoji}</div>
                <p className="text-white text-sm font-medium">{selectedStar2.name}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Celebrity Select Modal */}
      <CelebritySelectModal
        isOpen={modalType !== null}
        onClose={() => setModalType(null)}
        onSelect={handleSelectStar}
        excludeId={modalType === 'star1' ? selectedStar2?.id : selectedStar1?.id}
        title={modalType === 'star1' ? '첫 번째 스타 선택' : '두 번째 스타 선택'}
      />
    </div>
  );
}