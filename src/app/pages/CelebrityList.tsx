import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, TrendingUp, Clock, Sparkles, ChevronRight } from 'lucide-react';
import { CELEBRITIES, filterCelebrities, getTrendingCelebrities, getRecentlyViewedCelebrities, getMostSearchedCelebrities, Celebrity } from '../data/celebrities';
import { Chip } from '../components/Chip';

export default function CelebrityList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAllStars, setShowAllStars] = useState(false);

  const filteredStars = filterCelebrities(CELEBRITIES, searchTerm, selectedFilter);
  const trendingStars = getTrendingCelebrities(8);
  const recentlyViewed = getRecentlyViewedCelebrities(6);
  const mostSearched = getMostSearchedCelebrities(8);

  const displayedStars = showAllStars ? filteredStars : filteredStars.slice(0, 12);
  const hasMore = filteredStars.length > 12 && !showAllStars;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 pb-12">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>홈으로</span>
          </button>

          {/* Title */}
          <div className="mb-4">
            <h1 className="text-3xl text-white mb-1 flex items-center gap-3">
              <span>🌟</span>
              <span>스타 운세</span>
            </h1>
            <p className="text-purple-300">
              원하는 스타를 검색해보세요
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="스타 이름, 그룹명으로 검색 (500명+ 등록)"
              className="w-full bg-white/10 backdrop-blur-sm rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <Chip
              label="✨ 전체"
              selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
            />
            <Chip
              label="🎤 아이돌"
              selected={selectedFilter === 'idol'}
              onClick={() => setSelectedFilter('idol')}
            />
            <Chip
              label="🎬 배우"
              selected={selectedFilter === 'actor'}
              onClick={() => setSelectedFilter('actor')}
            />
            <Chip
              label="👨 남자"
              selected={selectedFilter === 'male'}
              onClick={() => setSelectedFilter('male')}
            />
            <Chip
              label="👩 여자"
              selected={selectedFilter === 'female'}
              onClick={() => setSelectedFilter('female')}
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-8">
        {/* 검색 결과가 있을 때만 결과 표시 */}
        {searchTerm || selectedFilter !== 'all' ? (
          <div>
            {/* Search Results Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl flex items-center gap-2">
                <Sparkles size={24} className="text-purple-400" />
                <span>검색 결과</span>
              </h2>
              <p className="text-white/60 text-lg font-medium">{filteredStars.length}명</p>
            </div>

            {/* Results Grid */}
            {filteredStars.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-7xl mb-6">🔍</div>
                <p className="text-white text-xl mb-3">검색 결과가 없습니다</p>
                <p className="text-white/60">다른 검색어를 입력해보세요</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-6">
                  {displayedStars.map((star) => (
                    <button
                      key={star.id}
                      onClick={() => navigate(`/celebrity/stars/${star.id}`, { state: { star } })}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all hover:scale-105 text-center group"
                    >
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl mb-2 group-hover:shadow-lg transition-shadow">
                        {star.emoji}
                      </div>
                      <p className="text-white text-sm font-medium mb-1 truncate">
                        {star.name}
                      </p>
                      <p className="text-white/60 text-xs truncate">
                        {star.category}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Show More Button */}
                {hasMore && (
                  <button
                    onClick={() => setShowAllStars(true)}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl py-4 text-white font-medium transition-all flex items-center justify-center gap-2"
                  >
                    <span>전체 {filteredStars.length}명 보기</span>
                    <ChevronRight size={20} />
                  </button>
                )}
              </>
            )}
          </div>
        ) : (
          // 검색 전 초기 화면
          <>
            {/* Trending Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl flex items-center gap-3">
                  <TrendingUp size={24} className="text-pink-400" />
                  <span>지금 많이 찾는 스타</span>
                </h2>
                <button
                  onClick={() => setShowAllStars(true)}
                  className="text-purple-300 hover:text-white transition-colors text-sm flex items-center gap-1"
                >
                  <span>전체보기</span>
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
                {trendingStars.map((star, index) => (
                  <button
                    key={star.id}
                    onClick={() => navigate(`/celebrity/stars/${star.id}`, { state: { star } })}
                    className="bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl p-4 hover:from-purple-600/40 hover:to-pink-600/40 transition-all hover:scale-105 text-center border border-purple-500/30 group relative"
                  >
                    {/* Ranking Badge */}
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl mb-2 group-hover:shadow-lg transition-shadow">
                      {star.emoji}
                    </div>
                    <p className="text-white text-sm font-medium mb-1 truncate">
                      {star.name}
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <span className="text-red-400 text-xs">↑</span>
                      <span className="text-red-400 text-xs font-bold">HOT</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Most Searched Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl flex items-center gap-3">
                  <Sparkles size={24} className="text-yellow-400" />
                  <span>실시간 검색 스타</span>
                </h2>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
                {mostSearched.map((star) => (
                  <button
                    key={star.id}
                    onClick={() => navigate(`/celebrity/stars/${star.id}`, { state: { star } })}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all hover:scale-105 text-center"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-3xl mb-2">
                      {star.emoji}
                    </div>
                    <p className="text-white text-sm font-medium mb-1 truncate">
                      {star.name}
                    </p>
                    <p className="text-white/60 text-xs truncate">
                      {star.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recently Viewed Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl flex items-center gap-3">
                  <Clock size={24} className="text-blue-400" />
                  <span>최근 많이 본 스타</span>
                </h2>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {recentlyViewed.map((star) => (
                  <button
                    key={star.id}
                    onClick={() => navigate(`/celebrity/stars/${star.id}`, { state: { star } })}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all hover:scale-105 text-center"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl mb-2">
                      {star.emoji}
                    </div>
                    <p className="text-white text-sm font-medium mb-1 truncate">
                      {star.name}
                    </p>
                    <p className="text-white/60 text-xs truncate">
                      {star.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* View All CTA */}
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-8 text-center border border-purple-500/30">
              <div className="text-5xl mb-4">🎭</div>
              <h3 className="text-white text-2xl mb-3">전체 셀럽 보기</h3>
              <p className="text-white/70 mb-6">
                300명 이상의 연예인 운세를 확인하세요
              </p>
              <button
                onClick={() => {
                  setShowAllStars(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl px-8 py-4 text-white font-medium transition-all inline-flex items-center gap-2"
              >
                <span>전체 스타 탐색하기</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </>
        )}

        {/* Show All Stars Section */}
        {showAllStars && !searchTerm && selectedFilter === 'all' && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl flex items-center gap-2">
                <span>✨</span>
                <span>전체 스타 ({CELEBRITIES.length}명)</span>
              </h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {CELEBRITIES.map((star) => (
                <button
                  key={star.id}
                  onClick={() => navigate(`/celebrity/stars/${star.id}`, { state: { star } })}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all hover:scale-105 text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl mb-2">
                    {star.emoji}
                  </div>
                  <p className="text-white text-sm font-medium mb-1 truncate">
                    {star.name}
                  </p>
                  <p className="text-white/60 text-xs truncate">
                    {star.category}
                  </p>
                  {star.group && (
                    <p className="text-white/40 text-xs truncate mt-1">
                      {star.group}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
          <p className="text-white/70 leading-relaxed">
            💡 스타를 선택하면 오늘의 운세와 궁합을 확인할 수 있어요<br />
            <span className="text-purple-300">300명 이상의 연예인 데이터베이스</span>에서 원하는 스타를 찾아보세요
          </p>
        </div>
      </div>
    </div>
  );
}