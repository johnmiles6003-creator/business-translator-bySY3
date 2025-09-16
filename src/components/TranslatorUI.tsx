import React, { useRef, useEffect } from 'react';
import type { Message } from '../App';
import { CopyButton } from './CopyButton';
import { Spinner } from './Spinner';

interface TranslatorUIProps {
  messages: Message[];
  currentInput: string;
  setCurrentInput: (text: string) => void;
  onTranslate: () => void;
  direction: 'ko-en' | 'en-ko';
}

const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

export const TranslatorUI: React.FC<TranslatorUIProps> = ({
  messages,
  currentInput,
  setCurrentInput,
  onTranslate,
  direction
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (currentInput.trim()) {
        onTranslate();
      }
    }
  };
  
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onTranslate();
  }

  const placeholderText = direction === 'ko-en' 
    ? "번역할 내용을 입력하세요 (Enter로 전송, Shift+Enter로 줄바꿈)"
    : "Enter text to translate (Press Enter to send, Shift+Enter for new line)";

  return (
    <div className="flex flex-col flex-grow w-full max-w-6xl mx-auto p-4 overflow-hidden">
      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto pr-2 space-y-6">
        {messages.map(msg => {
          const isKoToEn = msg.direction === 'ko-en';
          const sourceText = isKoToEn ? msg.korean : msg.english;
          const translatedText = isKoToEn ? msg.english : msg.korean;
          
          const sourceLang = isKoToEn ? '🇰🇷 Korean' : '🇺🇸 English';
          const targetLang = isKoToEn ? '🇺🇸 English (Business)' : '🇰🇷 Korean (Business)';

          return (
            <div key={msg.id}>
              {/* Source Bubble (User) */}
              <div className="flex justify-end">
                <div className="bg-blue-600 text-white p-3 rounded-lg max-w-lg shadow-md">
                  <p className="text-sm font-semibold mb-1">{sourceLang}</p>
                  <p className="whitespace-pre-wrap">{sourceText}</p>
                </div>
              </div>

              {/* Translated Bubble (AI) */}
              <div className="mt-2 flex justify-start">
                <div className="bg-slate-700 text-slate-100 p-3 rounded-lg max-w-lg shadow-md">
                  <p className="text-sm font-semibold text-slate-300 mb-1">{targetLang}</p>
                  {msg.isLoading && !translatedText && <Spinner />}
                  {translatedText && (
                    <p className="whitespace-pre-wrap">
                      {translatedText}
                      {msg.isLoading && <span className="inline-block w-2 h-4 bg-slate-100 animate-pulse ml-1"></span>}
                    </p>
                  )}
                  {msg.error && <p className="text-red-400">{msg.error}</p>}
                  
                  {!msg.isLoading && translatedText && <CopyButton textToCopy={translatedText} />}
                </div>
              </div>
            </div>
          );
        })}
         <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-4 flex-shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholderText}
            className="w-full p-4 pr-16 border bg-slate-700 border-slate-600 text-slate-100 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            rows={2}
          />
          <button
            type="submit"
            disabled={!currentInput.trim()}
            className="absolute bottom-3 right-3 p-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 disabled:bg-slate-500 disabled:cursor-not-allowed transform hover:scale-110 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400"
            aria-label="Translate"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
