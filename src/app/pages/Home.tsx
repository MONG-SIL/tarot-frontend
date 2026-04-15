import { useNavigate } from 'react-router';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6 flex items-center justify-center">
      <div className="max-w-md w-full">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🔮</div>
          <h1 className="text-4xl text-white mb-2">
            운세의 문
          </h1>
          <p className="text-purple-300 text-lg mb-2">
            팬심으로 보는 오늘의 운세
          </p>
          <p className="text-white/60 text-sm">
            당신의 운명을 함께 탐험해요 ✨
          </p>
        </div>

        {/* Main CTAs - 4개 (프로토타입) */}
        <div className="space-y-3 mb-8">
          {/* 1. 오늘의 운세 */}
          <button
            onClick={() => navigate('/tarot/daily')}
            className="w-full bg-gradient-to-br from-purple-600 to-purple-500 rounded-2xl p-6 text-left hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                ✨
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">오늘의 운세</h2>
                <p className="text-white/80 text-sm">
                  카드 한 장으로 오늘의 운을 확인해보세요
                </p>
              </div>
              <div className="text-white/60 text-2xl">→</div>
            </div>
          </button>

          {/* 2. 타로 상담 */}
          <button
            onClick={() => navigate('/tarot/consultation')}
            className="w-full bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-6 text-left hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                💬
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">타로 상담</h2>
                <p className="text-white/80 text-sm">
                  3장의 카드로 구체적인 고민을 해결해보세요
                </p>
              </div>
              <div className="text-white/60 text-2xl">→</div>
            </div>
          </button>

          {/* 3. 연예인 운세 */}
          <button
            onClick={() => navigate('/celebrity/stars')}
            className="w-full bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl p-6 text-left hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                ⭐
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">연예인 운세</h2>
                <p className="text-white/80 text-sm">
                  좋아하는 스타의 오늘 운세를 확인하세요
                </p>
              </div>
              <div className="text-white/60 text-2xl">→</div>
            </div>
          </button>

          {/* 4. 연예인 궁합 */}
          <button
            onClick={() => navigate('/celebrity')}
            className="w-full bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 text-left hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                💕
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">연예인 궁합</h2>
                <p className="text-white/80 text-sm">
                  스타들의 케미와 나와의 궁합을 알아보세요
                </p>
              </div>
              <div className="text-white/60 text-2xl">→</div>
            </div>
          </button>
        </div>

        {/* History Button */}
        <button
          onClick={() => navigate('/history')}
          className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-white/20 transition-colors"
        >
          <span className="text-white">📚 지난 운세 보기</span>
        </button>
      </div>
    </div>
  );
}