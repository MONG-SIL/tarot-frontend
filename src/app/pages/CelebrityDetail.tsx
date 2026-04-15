import { useNavigate, useLocation, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Celebrity } from '../data/celebrities';

export default function CelebrityDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  // Get star data from navigation state or mock data
  const star: Celebrity = location.state?.star || {
    id: Number(id),
    name: '연예인',
    birthDate: '1990-01-01',
    category: '가수',
    emoji: '⭐',
    gender: '여자',
    type: '솔로'
  };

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

        {/* Star Profile */}
        <div className="bg-gradient-to-br from-purple-600/50 to-pink-600/50 backdrop-blur-sm rounded-3xl p-8 mb-8 text-center">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-5xl mb-4">
            {star.emoji}
          </div>
          <h1 className="text-3xl text-white mb-2">{star.name}</h1>
          <p className="text-white/80 mb-1">{star.category}</p>
          {star.group && (
            <p className="text-white/60 text-sm mb-2">{star.group}</p>
          )}
          <p className="text-white/60 text-sm">생년월일: {star.birthDate}</p>
        </div>

        {/* CTA 3개 - 핵심 행동 */}
        <div className="space-y-3 mb-8">
          {/* 1. 연예인 운세 (Primary CTA) */}
          <button
            onClick={() => navigate('/celebrity/fortune-result', { 
              state: { 
                type: 'celebrity',
                celebrity: star 
              } 
            })}
            className="w-full bg-gradient-to-br from-purple-600 to-purple-500 rounded-2xl p-5 text-center hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl">✨</span>
              <div>
                <h3 className="text-white text-lg font-medium">오늘의 운세 보기</h3>
                <p className="text-white/70 text-sm">{star.name}님의 오늘 운세를 확인하세요</p>
              </div>
            </div>
          </button>

          {/* 2. 스타+스타 궁합 */}
          <button
            onClick={() => navigate('/celebrity/star-match', { 
              state: { preSelectedStar: star } 
            })}
            className="w-full bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl p-5 text-center hover:scale-105 transition-transform shadow-xl"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl">💫</span>
              <div>
                <h3 className="text-white text-lg font-medium">스타+스타 궁합</h3>
                <p className="text-white/70 text-sm">다른 스타와의 케미를 확인하세요</p>
              </div>
            </div>
          </button>
        </div>

        {/* Star Info */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-white text-lg mb-3 flex items-center gap-2">
            <span>🎯</span>
            <span>주요 특징</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-purple-500/30 rounded-full text-white text-sm">
              {star.type}
            </span>
            <span className="px-3 py-1 bg-pink-500/30 rounded-full text-white text-sm">
              {star.gender}
            </span>
            <span className="px-3 py-1 bg-orange-500/30 rounded-full text-white text-sm">
              카리스마
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}