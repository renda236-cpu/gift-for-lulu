import React from 'react';
import { Heart, X, Minus, Maximize2 } from 'lucide-react';

interface MessageCardProps {
  id: number;
  text: string;
  x: number;
  y: number;
  rotation: number;
  headerColor: string;
  zIndex: number;
}

export const MessageCard: React.FC<MessageCardProps> = ({
  text,
  x,
  y,
  rotation,
  headerColor,
  zIndex,
}) => {
  return (
    <div
      className="absolute flex flex-col w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden pointer-events-none select-none transition-all duration-500 ease-out"
      style={{
        left: x,
        top: y,
        transform: `rotate(${rotation}deg)`,
        zIndex: zIndex,
        // Initial entrance animation
        animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
      }}
    >
      {/* Window Header */}
      <div className={`${headerColor} px-3 py-1.5 flex items-center justify-between border-b border-gray-100/50`}>
        <div className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
          <span className="text-xs font-bold text-gray-700">提示</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-50">
          <Minus className="w-3 h-3" />
          <Maximize2 className="w-3 h-3" />
          <X className="w-3 h-3" />
        </div>
      </div>

      {/* Window Body */}
      <div className="p-4 bg-white/95 backdrop-blur-sm">
        <p className="text-sm text-gray-800 font-medium leading-relaxed tracking-wide">
          {text}
        </p>
      </div>

      <style>{`
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.5) rotate(${rotation}deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(${rotation}deg);
          }
        }
      `}</style>
    </div>
  );
};