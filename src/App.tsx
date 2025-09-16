import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TranslatorUI } from './components/TranslatorUI';
import { translateTextStream } from './services/geminiService';

export interface Message {
  id: number;
  korean: string;
  english: string;
  isLoading: boolean;
  error: string | null;
  direction: 'ko-en' | 'en-ko';
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState<string>('');
  const [direction, setDirection] = useState<'ko-en' | 'en-ko'>('ko-en');

  const toggleDirection = () => {
    setDirection(prev => prev === 'ko-en' ? 'en-ko' : 'ko-en');
  };
  
  const handleTranslate = useCallback(async () => {
    const textToTranslate = currentInput.trim();
    if (!textToTranslate) return;

    const newId = Date.now();
    const newMessage: Message = {
      id: newId,
      korean: direction === 'ko-en' ? textToTranslate : '',
      english: direction === 'en-ko' ? textToTranslate : '',
      isLoading: true,
      error: null,
      direction: direction,
    };
    
    setMessages(prev => [...prev, newMessage]);
    setCurrentInput('');

    try {
      const stream = await translateTextStream(textToTranslate, direction);
      
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        setMessages(prev =>
          prev.map(msg => {
            if (msg.id !== newId) return msg;
            if (msg.direction === 'ko-en') {
              return { ...msg, english: msg.english + chunkText };
            } else {
              return { ...msg, korean: msg.korean + chunkText };
            }
          })
        );
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(err);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newId ? { ...msg, error: errorMessage } : msg
        )
      );
    } finally {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newId ? { ...msg, isLoading: false } : msg
        )
      );
    }
  }, [currentInput, direction]);

  return (
    <div className="min-h-screen h-screen flex flex-col font-sans bg-slate-800 text-slate-100">
      <Header direction={direction} onToggleDirection={toggleDirection} />
      <TranslatorUI
        messages={messages}
        currentInput={currentInput}
        setCurrentInput={setCurrentInput}
        onTranslate={handleTranslate}
        direction={direction}
      />
      <footer className="text-center p-2 text-slate-500 text-xs">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;