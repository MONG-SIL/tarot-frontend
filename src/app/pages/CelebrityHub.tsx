import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function CelebrityHub() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>홈으로</span>
        </button>

        {/* Title */}
        <div className="text-center mb-12">
          <div className="text-5xl mb-4">💕</div>
          <h1 className="text-3xl text-white mb-2">
            연예인 궁합
          </h1>
          <p className="text-purple-300">
            스타들의 케미를 확인해보세요
          </p>
        </div>

        {/* Menu Cards - 2개만 (궁합 중심) */}
        <div className="space-y-4">
          {/* Star + Star Match */}
          <button
            onClick={() => navigate('/celebrity/star-match')}
            className="w-full bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl p-6 text-left hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                💫
              </div>
              <div className="flex-1">
                <h2 className="text-xl text-white mb-1">스타+스타 궁합</h2>
                <p className="text-white/80 text-sm">
                  두 연예인의 궁합을 확인해보세요
                </p>
              </div>
              <div className="text-white/60 text-2xl">→</div>
            </div>
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <p className="text-white/70 text-sm text-center">
            💡 생년월일 기반으로<br />
            궁합을 분석합니다
          </p>
        </div>
      </div>
    </div>
  );
}