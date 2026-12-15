import React, { useState, useRef, useEffect } from 'react';
import { PARTNER, SAMPLE_MESSAGES, STARTER_PROMPTS } from './data/chatData';
import Sidebar from './components/Sidebar';
import ChatHeader from './components/ChatHeader';
import ConnectionBanner from './components/ConnectionBanner';
import MessageBubble from './components/MessageBubble';
import ChatStates from './components/ChatStates';
import ChatInput from './components/ChatInput';
import OverviewPanel from './components/OverviewPanel';

export default function App() {
  const [status, setStatus] = useState('chat');
  const [messages, setMessages] = useState(SAMPLE_MESSAGES);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  const sendMessage = (text) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: cleanText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setStatus('chat');
  };

  const changeStatus = (nextStatus) => {
    setStatus(nextStatus);
    if (nextStatus === 'empty') setMessages([]);
    if (nextStatus === 'chat' && messages.length === 0) setMessages(SAMPLE_MESSAGES);
  };

  const isDisabled = status === 'loading' || status === 'error';

  return (
    <div className="h-dvh w-full overflow-hidden flex bg-[#F7F3EB] text-[#2B2124] font-sans">
      <Sidebar />

      <div className="flex-1 min-w-0 min-h-0 flex md:p-4 md:gap-4 overflow-hidden">
        <main className="flex-1 min-w-0 min-h-0 flex flex-col bg-white md:rounded-2xl md:border md:border-[#E8DFD3] overflow-hidden">
          <ChatHeader partner={PARTNER} status={status} onChangeStatus={changeStatus} />

          <div className="chat-scroll flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2.5 sm:px-5 py-3 sm:py-4 space-y-3 bg-white">
            <ConnectionBanner />

            {status !== 'chat' ? (
              <ChatStates
                status={status}
                prompts={STARTER_PROMPTS}
                onRetry={() => changeStatus('chat')}
                onSelectPrompt={sendMessage}
              />
            ) : (
              <>
                <div className="text-center py-1">
                  <span className="text-[11px] px-3 py-0.5 rounded-full bg-[#F3ECE1] text-[#7A686D]">
                    Today
                  </span>
                </div>
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} partnerInitial={PARTNER.initial} />
                ))}
                <div ref={bottomRef} />
              </>
            )}
          </div>

          <ChatInput
            value={input}
            onChange={setInput}
            onSend={() => sendMessage(input)}
            disabled={isDisabled}
            onFocus={() => setTimeout(scrollToBottom, 150)}
          />
        </main>

        <OverviewPanel partner={PARTNER} />
      </div>
    </div>
  );
}
