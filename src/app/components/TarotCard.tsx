import { TarotCard as TarotCardType } from '../data/tarot';

interface TarotCardProps {
  card?: TarotCardType;
  isSelected?: boolean;
  isRevealed?: boolean;
  onClick?: () => void;
  index?: number;
}

export function TarotCard({ 
  card, 
  isSelected = false, 
  isRevealed = false,
  onClick,
  index = 0
}: TarotCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        relative w-24 h-36 rounded-2xl cursor-pointer transition-all duration-300
        hover:scale-105 hover:-translate-y-2 hover:shadow-xl
        ${isSelected 
          ? 'ring-4 ring-purple-600 shadow-lg shadow-purple-600/50 scale-105' 
          : ''
        }
      `}
    >
      {/* Card Back */}
      <div className={`
        absolute inset-0 rounded-2xl transition-opacity duration-500
        bg-gradient-to-br from-purple-600 to-purple-900
        flex items-center justify-center
        ${isRevealed ? 'opacity-0' : 'opacity-100'}
      `}>
        <div className="text-4xl">✨</div>
      </div>
      
      {/* Card Front */}
      {isRevealed && card && (
        <div className="absolute inset-0 rounded-2xl bg-white p-3 flex flex-col items-center justify-center shadow-lg">
          <div className="text-2xl mb-2">🔮</div>
          <div className="text-xs text-center font-medium text-slate-900">
            {card.nameKr}
          </div>
        </div>
      )}
    </div>
  );
}
