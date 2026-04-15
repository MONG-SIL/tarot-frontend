import { useNavigate } from 'react-router';
import { AlertCircle, Home, RefreshCw } from 'lucide-react';
import { Button } from '../components/Button';

interface ErrorProps {
  message?: string;
  onRetry?: () => void;
}

export default function Error({ message, onRetry }: ErrorProps) {
  const navigate = useNavigate();

  const defaultMessage = message || '문제가 발생했습니다. 다시 시도해주세요.';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-red-500/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle size={48} className="text-red-400" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-2xl text-white mb-3">
          오류가 발생했습니다
        </h1>
        <p className="text-white/70 mb-8">
          {defaultMessage}
        </p>

        {/* Error Details (Optional) */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-8">
          <p className="text-white/60 text-sm">
            문제가 지속되면 잠시 후 다시 시도해주세요.<br />
            또는 홈으로 돌아가서 다시 시작하세요.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {onRetry && (
            <Button
              onClick={onRetry}
              fullWidth
              className="text-lg py-4"
            >
              <RefreshCw size={20} className="mr-2" />
              다시 시도
            </Button>
          )}
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            <Home size={20} className="text-white" />
            <span className="text-white">홈으로 돌아가기</span>
          </button>
        </div>

        {/* Support Info */}
        <div className="mt-8">
          <p className="text-white/40 text-xs">
            문제가 계속되면 고객센터로 문의해주세요
          </p>
        </div>
      </div>
    </div>
  );
}
