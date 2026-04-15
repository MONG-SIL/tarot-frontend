export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        {/* Animated Icon */}
        <div className="mb-8 relative">
          <div className="text-7xl animate-bounce-slow">🔮</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          </div>
        </div>

        {/* Loading Text */}
        <h1 className="text-2xl text-white mb-3">
          운세를 확인하고 있습니다...
        </h1>
        <p className="text-white/60 text-sm">
          잠시만 기다려주세요
        </p>

        {/* Loading Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse delay-75"></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-150"></div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .delay-75 {
          animation-delay: 0.075s;
        }
        .delay-150 {
          animation-delay: 0.15s;
        }
      `}</style>
    </div>
  );
}
