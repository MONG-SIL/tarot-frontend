import { useState, useEffect } from 'react';
import { X, Search, TrendingUp } from 'lucide-react';
import { Celebrity, FILTER_CATEGORIES, filterCelebrities, getTrendingCelebrities, CELEBRITIES } from '../data/celebrities';
import { Chip } from './Chip';

interface CelebritySelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (celebrity: Celebrity) => void;
  excludeId?: number;
  title?: string;
}

export function CelebritySelectModal({
  isOpen,
  onClose,
  onSelect,
  excludeId,
  title = '스타 선택'
}: CelebritySelectModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const allCelebrities = CELEBRITIES;
  const trendingStars = getTrendingCelebrities(12);
  const filteredCelebrities = filterCelebrities(allCelebrities, searchTerm, selectedFilter)
    .filter(celeb => celeb.id !== excludeId);

  const displayedCelebrities = showAll ? filteredCelebrities : filteredCelebrities.slice(0, 18);
  const isSearching = searchTerm || selectedFilter !== 'all';

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelect = (celebrity: Celebrity) => {
    onSelect(celebrity);
    onClose();
    setSearchTerm('');
    setSelectedFilter('all');
    setShowAll(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl bg-gradient-to-br from-slate-900 to-purple-900 rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl text-white font-medium">{title}</h2>
            <p className="text-purple-300 text-sm mt-1">500명+ 연예인 데이터베이스</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Search */}
            <div className="relative mb-6">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="스타 이름, 그룹명으로 검색"
                className="w-full bg-white/10 backdrop-blur-sm rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {FILTER_CATEGORIES.map((filter) => (
                <Chip
                  key={filter.id}
                  label={`${filter.icon} ${filter.name}`}
                  selected={selectedFilter === filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                />
              ))}
            </div>

            {/* Trending Section (only show when not searching) */}
            {!isSearching && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp size={20} className="text-pink-400" />
                  <h3 className="text-white font-medium text-lg">지금 많이 찾는 스타</h3>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                  {trendingStars.slice(0, 12).map((star, index) => (
                    <button
                      key={star.id}
                      onClick={() => handleSelect(star)}
                      className="bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl p-3 hover:from-purple-600/40 hover:to-pink-600/40 transition-all hover:scale-105 text-center group border border-purple-500/30 relative"
                    >
                      {index < 3 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </div>
                      )}
                      <div className="w-14 h-14 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl mb-2 group-hover:shadow-lg transition-shadow">
                        {star.emoji}
                      </div>
                      <p className="text-white text-xs font-medium truncate">
                        {star.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-white/60 text-sm">
                {isSearching ? '검색 결과' : '전체 스타'} · {filteredCelebrities.length}명
              </p>
            </div>

            {/* Celebrity Grid */}
            {filteredCelebrities.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-white/60">검색 결과가 없습니다</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-6">
                  {displayedCelebrities.map((celebrity) => (
                    <button
                      key={celebrity.id}
                      onClick={() => handleSelect(celebrity)}
                      className="bg-white/10 hover:bg-white/20 rounded-2xl p-3 transition-all hover:scale-105 text-center group"
                    >
                      <div className="w-14 h-14 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl mb-2 group-hover:shadow-lg transition-shadow">
                        {celebrity.emoji}
                      </div>
                      <p className="text-white text-xs font-medium mb-1 truncate">
                        {celebrity.name}
                      </p>
                      <p className="text-white/60 text-xs truncate">
                        {celebrity.category}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Show More Button */}
                {!showAll && filteredCelebrities.length > 18 && (
                  <button
                    onClick={() => setShowAll(true)}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl py-4 text-white transition-colors font-medium"
                  >
                    전체 {filteredCelebrities.length}명 보기
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}