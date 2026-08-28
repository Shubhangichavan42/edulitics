import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, Loader2, Lightbulb, RefreshCw } from 'lucide-react';
import { UserProfile, OptionForm } from '../types';

interface AICounselorModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  activeOptionForm?: OptionForm;
  initialPrompt?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AICounselorModal: React.FC<AICounselorModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  activeOptionForm,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello ${userProfile.fullName.split(' ')[0]}! I am your **Edulitics AI Counselor**. 

I have your profile loaded:
- **MHT-CET Score:** ${userProfile.cetPercentile}%ile (~Rank ${userProfile.cetRank})
- **Category:** ${userProfile.category} | **Home University:** ${userProfile.homeUniversity}
- **Quotas:** ${userProfile.appliedTags.join(', ') || 'General'}

How can I assist you with your Maharashtra engineering college admissions today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || input).trim();
    if (!messageContent || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/counselor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageContent,
          userProfile,
          currentOptionForm: activeOptionForm?.items || [],
        }),
      });

      const data = await response.json();
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.text || 'I analyzed your query.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botMsg]);
// BUG: Unterminated template literal here caused a syntax error and blocked builds — closed the backtick before `timestamp`.
    } catch (err) {
  console.error('Error fetching AI response:', err);
  const fallbackMsg: Message = {
    id: (Date.now() + 1).toString(),
    sender: 'assistant',
    text: `At **${userProfile.cetPercentile}%ile (${userProfile.category} - ${userProfile.homeUniversity})**, your best chances are in top Pune/Mumbai colleges like PICT (E&TC/AIDS), VIT Pune, and similar institutions. Ask me to compare specific colleges or generate an option form.`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  setMessages(prev => [...prev, fallbackMsg]);
} finally {
  setIsLoading(false);
}
  };

  const quickQuestions = [
    `Will I get PICT CS with ${userProfile.cetPercentile}%ile?`,
    "Explain CAP Round 1 Betterment vs Freeze rules",
    "Compare COEP E&TC vs PICT Computer Engg",
    "How to get 100% Tuition fee waiver under TFWS?",
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#000666] via-[#1a237e] to-[#072189] text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-[#fdc003] flex items-center justify-center border border-white/20">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white">Edulitics AI Counselor</h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#fdc003]/20 text-[#fdc003] border border-[#fdc003]/30">
                  Gemini 3.7
                </span>
              </div>
              <span className="text-[11px] text-white/70">
                Maharashtra CET Admissions & CAP Strategy Advisor
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-[#f8f9fa] flex flex-col gap-3.5 text-xs">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[88%] ${isUser ? 'self-end flex-row-reverse' : 'self-start'}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                    isUser ? 'bg-[#000666] text-white' : 'bg-gradient-to-tr from-[#785900] to-[#fdc003] text-white'
                  }`}
                >
                  {isUser ? <User size={14} /> : <Bot size={14} />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl shadow-2xs leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-[#000666] text-white rounded-tr-xs'
                      : 'bg-white text-gray-800 border border-gray-200/90 rounded-tl-xs'
                  }`}
                >
                  {msg.text}
                  <span className={`block text-[9px] mt-1.5 ${isUser ? 'text-white/60 text-right' : 'text-gray-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-2.5 max-w-[80%] self-start items-center">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#785900] to-[#fdc003] text-white flex items-center justify-center shrink-0">
                <Bot size={14} />
              </div>
              <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-xs flex items-center gap-2 text-gray-600 shadow-2xs">
                <Loader2 size={14} className="animate-spin text-[#000666]" />
                <span className="font-medium">Edulitics Counselor is analyzing DTE data...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="p-2.5 bg-gray-50 border-t border-gray-200 overflow-x-auto no-scrollbar flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-400 shrink-0 flex items-center gap-1">
            <Lightbulb size={12} className="text-[#785900]" /> Ideas:
          </span>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="text-[11px] bg-white text-gray-700 hover:bg-gray-100 hover:text-[#000666] px-2.5 py-1 rounded-full border border-gray-200 whitespace-nowrap shadow-2xs transition-all active:scale-95"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-gray-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Maharashtra colleges, cutoffs, or CAP strategy..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#000666]/20 placeholder:text-gray-400"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 rounded-xl bg-[#000666] text-white hover:bg-[#1a237e] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-md transition-all shrink-0 active:scale-95"
            >
              <Send size={16} className="text-[#fdc003]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
