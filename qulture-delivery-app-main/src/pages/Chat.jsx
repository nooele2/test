import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MoreVertical, Plus, SendHorizontal, ThumbsUp, ThumbsDown } from 'lucide-react';
import { sendMessage, getChatHistory, submitFeedback } from '../services/chatService';
import { useAuth } from '../context/AuthContext';
import { formatTime } from '../utils/helpers';
import './styles/Chat.css';

const STORAGE_KEY = 'chat_conversation_id';

const WELCOME_MSG = {
  id: 'welcome',
  role: 'assistant',
  content: "Hi there! 👋 I'm your Qulture virtual assistant. How can I help you today?",
  time: '',
  feedback: null,
};

const quickReplies = ['Track my order', 'Reward points', 'Talk to human'];

export default function Chat() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [inputText, setInputText] = useState('');
  const [conversationId, setConversationId] = useState(
    () => localStorage.getItem(STORAGE_KEY) ?? null
  );
  const [isTyping, setIsTyping] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [error, setError] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const menuRef = useRef(null);
  const timeoutRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Restore conversation history if a previous session exists
  useEffect(() => {
    if (!isAuthenticated || !conversationId) return;

    const loadHistory = async () => {
      setIsLoadingHistory(true);
      try {
        const { data } = await getChatHistory(conversationId);
        const msgs = Array.isArray(data?.messages) ? data.messages : [];
        if (msgs.length === 0) return;

        setMessages(
          msgs.map((m) => ({
            id: m.message_id,
            role: m.role,
            content: m.content,
            time: formatTime(m.created_at),
            feedback: m.feedback ?? null,
          }))
        );
      } catch {
        // History fetch failed — keep welcome bubble, start fresh
        localStorage.removeItem(STORAGE_KEY);
        setConversationId(null);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadHistory();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  // Close the ⋮ menu on outside click
  useEffect(() => {
    if (!showMenu) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [showMenu]);

  const handleSend = async (text) => {
    const content = text || inputText.trim();
    if (!content || isTyping) return;

    setError(null);

    // Add user message to UI immediately (optimistic)
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      time: formatTime(new Date().toISOString()),
      feedback: null,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // 10-second timeout
    timeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      setError('The agent is taking a moment — please try again.');
    }, 10000);

    try {
      const { data } = await sendMessage(content, {
        conversationId,
        language: navigator.language?.startsWith('th') ? 'th' : 'en',
      });

      clearTimeout(timeoutRef.current);

      // Persist conversation_id so history can be restored on next visit
      if (!conversationId) {
        setConversationId(data.conversation_id);
        localStorage.setItem(STORAGE_KEY, data.conversation_id);
      }

      setMessages((prev) => [...prev, {
        id: data.message_id,
        role: 'assistant',
        content: data.reply,
        time: formatTime(data.created_at),
        feedback: null,
      }]);
    } catch {
      clearTimeout(timeoutRef.current);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleFeedback = async (messageId, rating) => {
    // Optimistically update UI
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, feedback: rating } : msg
      )
    );

    try {
      await submitFeedback(messageId, rating);
    } catch {
      // Revert on failure
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, feedback: null } : msg
        )
      );
    }
  };

  const handleNewConversation = () => {
    clearTimeout(timeoutRef.current);
    localStorage.removeItem(STORAGE_KEY);
    setConversationId(null);
    setMessages([WELCOME_MSG]);
    setIsTyping(false);
    setError(null);
    setShowMenu(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-page">
      {/* Nav Bar */}
      <div className="chat-navbar">
        <button
          className="chat-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="chat-navbar__avatar" />
        <div className="chat-navbar__info">
          <p className="chat-navbar__name">Virtual Assistant</p>
          <p className="chat-navbar__status">
            {isTyping ? 'Typing...' : 'Online'}
          </p>
        </div>
        <div className="chat-navbar__menu-wrapper" ref={menuRef}>
          <button
            className="chat-navbar__menu"
            type="button"
            aria-label="Menu"
            onClick={() => setShowMenu((p) => !p)}
          >
            <MoreVertical size={20} />
          </button>
          {showMenu && (
            <div className="chat-navbar__dropdown">
              <button
                type="button"
                className="chat-navbar__dropdown-item"
                onClick={handleNewConversation}
              >
                New conversation
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages" role="log" aria-live="polite">
        <div className="chat-date-sep">
          {new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-msg chat-msg--${msg.role}`}
          >
            <div className="chat-msg__header">
              <div className={`chat-msg__avatar chat-msg__avatar--${msg.role}`} />
              <span className="chat-msg__sender">
                {msg.role === 'assistant' ? 'Assistant' : 'You'}
              </span>
            </div>
            <div className={`chat-bubble chat-bubble--${msg.role}`}>
              {msg.content}
            </div>

            {/* Feedback buttons — only on assistant messages */}
            {msg.role === 'assistant' && (
              <div className="chat-feedback">
                <button
                  type="button"
                  className={`chat-feedback__btn ${msg.feedback === 'up' ? 'chat-feedback__btn--active' : ''}`}
                  aria-label="Thumbs up"
                  onClick={() => handleFeedback(msg.id, 'up')}
                  disabled={msg.feedback !== null}
                >
                  <ThumbsUp size={14} />
                </button>
                <button
                  type="button"
                  className={`chat-feedback__btn ${msg.feedback === 'down' ? 'chat-feedback__btn--active' : ''}`}
                  aria-label="Thumbs down"
                  onClick={() => handleFeedback(msg.id, 'down')}
                  disabled={msg.feedback !== null}
                >
                  <ThumbsDown size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator — animated dots bubble */}
        {isTyping && (
          <div className="chat-msg chat-msg--assistant">
            <div className="chat-msg__header">
              <div className="chat-msg__avatar chat-msg__avatar--assistant" />
              <span className="chat-msg__sender">Assistant</span>
            </div>
            <div className="chat-bubble chat-bubble--assistant chat-bubble--typing">
              <span className="chat-typing-dot" />
              <span className="chat-typing-dot" />
              <span className="chat-typing-dot" />
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="chat-error">
            <p>{error}</p>
            <button type="button" onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Reply Chips */}
      <div className="chat-chips">
        {quickReplies.map((label) => (
          <button
            key={label}
            className="chat-chip"
            type="button"
            onClick={() => handleSend(label)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="chat-input-bar">
        <button
          className="chat-input-bar__attach"
          type="button"
          aria-label="Attach"
        >
          <Plus size={18} />
        </button>
        <input
          className="chat-input-bar__field"
          type="text"
          placeholder="Type your message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="chat-input-bar__send"
          type="button"
          aria-label="Send message"
          onClick={() => handleSend()}
          disabled={isTyping || !inputText.trim()}
        >
          <SendHorizontal size={18} />
        </button>
      </div>

      {/* Disclaimer */}
      <p className="chat-disclaimer">
        AI Assistant may make mistakes. Please verify important info.
      </p>
    </div>
  );
}
