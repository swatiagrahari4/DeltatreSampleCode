import React, { useState, useRef, useEffect } from 'react';
import OpenAI from 'openai';
import './Chat.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatProps {
  apiKey: string;
  onReset: () => void;
}

export default function Chat({ apiKey, onReset }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const client = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
      const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: updatedMessages,
      });

      const assistantContent = response.choices[0]?.message?.content ?? '';
      setMessages([...updatedMessages, { role: 'assistant', content: assistantContent }]);
    } catch (err: any) {
      setError(err?.message ?? 'An error occurred. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>Start a conversation with GPT-4o mini</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`message message-${msg.role}`}>
            <span className="message-label">{msg.role === 'user' ? 'You' : 'Assistant'}</span>
            <div className="message-content">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="message message-assistant">
            <span className="message-label">Assistant</span>
            <div className="message-content typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        {error && <div className="chat-error">{error}</div>}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input-area">
        <form onSubmit={sendMessage} className="chat-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={loading}
            autoFocus
          />
          <button type="submit" disabled={!input.trim() || loading}>
            Send
          </button>
        </form>
        <button className="reset-btn" onClick={onReset}>
          Change API Key
        </button>
      </div>
    </div>
  );
}
