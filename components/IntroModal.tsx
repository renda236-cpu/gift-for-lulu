import React from 'react';
import { Gift } from 'lucide-react';

interface IntroModalProps {
  onConfirm: () => void;
}

export const IntroModal: React.FC<IntroModalProps> = ({ onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-6">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-2xl overflow-hidden animate-bounce-slight transform transition-all">
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
          <div className="p-1.5 bg-purple-100 rounded-full">
            <Gift className="w-4 h-4 text-purple-600" />
          </div>
          <span className="font-semibold text-gray-700">神秘礼物</span>
        </div>

        {/* Content */}
        <div className="p-8 text-center">
          <h3 className="text-lg text-gray-800 leading-relaxed font-medium">
            璐璐，这里有一份专门为你准备的礼物，确定要现在打开看看吗？
          </h3>
        </div>

        {/* Footer/Actions */}
        <div className="px-6 py-4 border-t border-gray-50 flex justify-end">
          <button
            onClick={onConfirm}
            className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/30 active:scale-95 transition-all duration-200"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};