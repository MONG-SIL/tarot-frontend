import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Home } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A1A2E] to-[#3A0CA3] p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-4">🔮</div>
        <h1 className="text-4xl text-white mb-4">404</h1>
        <p className="text-purple-300 mb-8">
          페이지를 찾을 수 없습니다
        </p>
        <Button onClick={() => navigate('/')} className="inline-flex items-center gap-2">
          <Home size={20} />
          홈으로 돌아가기
        </Button>
      </div>
    </div>
  );
}
