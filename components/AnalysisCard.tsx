
import React, { useState } from 'react';
import { EnquiryAnalysis, IntentLevel } from '../types';

interface AnalysisCardProps {
  analysis: EnquiryAnalysis;
  onCopy: (text: string) => void;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ analysis, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(analysis.followUpMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIntentColor = (level: IntentLevel) => {
    switch (level) {
      case IntentLevel.HIGH:
        return 'bg-green-100 text-green-800 border-green-200';
      case IntentLevel.MEDIUM:
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case IntentLevel.LOW:
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${getIntentColor(analysis.intentLevel)}`}>
              {analysis.intentLevel}
            </span>
            <p className="text-gray-400 text-xs mt-2">
              {new Date(analysis.timestamp).toLocaleString()}
            </p>
          </div>
          <button 
            onClick={handleCopy}
            className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${copied ? 'bg-green-50 text-green-600' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Copied
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                Copy Message
              </>
            )}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Enquiry</h4>
            <p className="text-gray-700 italic border-l-4 border-gray-200 pl-4 py-1 text-sm bg-gray-50 rounded-r-md">
              "{analysis.enquiryText}"
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Reasoning</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {analysis.reasoning}
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Generated Follow-up</h4>
            <div className="bg-indigo-50/30 p-4 rounded-lg border border-indigo-100">
              <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                {analysis.followUpMessage}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;
