import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import type { ChatMessage } from '../../types/portfolio';
import { queryAssistant } from '../../utils/assistantEngine';

interface PortfolioChatProps {
  open: boolean;
  onToggle: () => void;
  variant?: 'plain' | 'world';
}

const SUGGESTIONS = ['Best project?', 'Why hire Isha?', 'Her research', 'Tech stack'];

export const PortfolioChat: React.FC<PortfolioChatProps> = ({
  open,
  onToggle,
  variant = 'plain',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      text: 'Hi! I’m Isha’s AI assistant. Ask me about her projects, research papers, DigiHIRE internship, or how to reach her.',
    },
  ]);
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const sendQuestion = (raw: string) => {
    const q = raw.trim();
    if (!q) return;

    setShowSuggestions(false);
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: q };
    const fullReply = queryAssistant(q);
    const botId = `a-${Date.now()}`;

    setMessages((prev) => [...prev, userMsg, { id: botId, role: 'assistant', text: '' }]);

    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    let cursor = 0;
    const stepSize = Math.max(2, Math.ceil(fullReply.length / 26));
    timerRef.current = window.setInterval(() => {
      cursor += stepSize;
      const chunk = fullReply.slice(0, cursor);
      setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, text: chunk } : m)));
      if (cursor >= fullReply.length && timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, 18);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input;
    setInput('');
    sendQuestion(q);
  };

  return (
    <>
      <button
        id="cb"
        className={`chat-fab ${variant}`}
        type="button"
        aria-label="Chat with Isha’s AI assistant"
        onClick={onToggle}
      >
        {open ? <X size={16} /> : <MessageSquare size={16} />}
        <span>{open ? 'Close AI' : 'Ask Isha’s AI'}</span>
      </button>

      <div id="cp" className={`chat-panel ${variant}${open ? ' on' : ''}`}>
        <div id="ch">
          <div>
            Isha’s AI assistant
            <span>Grounded strictly in her verified résumé</span>
          </div>
          <button type="button" className="chat-close" aria-label="Close assistant" onClick={onToggle}>
            <X size={16} />
          </button>
        </div>

        <div id="cm" ref={bodyRef} aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`msg ${m.role === 'user' ? 'u' : 'b'}`}>
              {m.text || '…'}
            </div>
          ))}
        </div>

        {showSuggestions && (
          <div id="cs">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => sendQuestion(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        <form id="cf" onSubmit={handleSubmit}>
          <input
            id="ci"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, skills, papers…"
            autoComplete="off"
          />
          <button type="submit" aria-label="Send question">
            <Send size={15} />
          </button>
        </form>
      </div>
    </>
  );
};
