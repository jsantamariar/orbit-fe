import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const OrbIcon = ({ color, size = 32 }: { color: string, size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ filter: `drop-shadow(0 0 ${size/4}px ${color})` }}>
    <circle cx="12" cy="12" r="10" opacity="0.8" />
    <circle cx="12" cy="12" r="6" fill="rgba(255,255,255,0.4)" />
    <circle cx="12" cy="12" r="2" fill="#fff" />
  </svg>
);

const orbesConversations = [
  { id: 1, title: 'Aurea (Golden)', name: 'Aurea', focus: 'Success & Abundance', voice: 'Empowering and direct', time: 'Just now', message: 'Visualize your goals with clarity and take the first step.', color: '#FFD700' },
  { id: 2, title: 'Selene (Violet)', name: 'Selene', focus: 'Intuition & Dreams', voice: 'Poetic and mystical', time: '1h', message: 'What did that dream reveal to you last night? The shadows speak.', color: '#a88bff' },
  { id: 3, title: 'Lúa (Rose)', name: 'Lúa', focus: 'Love & Compassion', voice: 'Gentle and caring', time: '5h', message: 'I am here to listen, without judgment.', color: '#ff8ad8' },
  { id: 4, title: 'Kael (Blue)', name: 'Kael', focus: 'Truth & Structure', voice: 'Wise and analytical', time: '1d', message: 'Let\'s break down the structure of the problem step by step.', color: '#4dacff' },
  { id: 5, title: 'Atlas (Green)', name: 'Atlas', focus: 'Healing & Balance', voice: 'Calm and grounding', time: '2d', message: 'Breathe deeply. Find your center in the storm.', color: '#5ce6a1' }
];

const FilterIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const PaperclipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const MicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
);

const SendIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

function Chat() {
  const location = useLocation();
  const passedOrb = location.state?.orb;
  
  const [activeConv, setActiveConv] = useState(1);
  const [selectedOrb, setSelectedOrb] = useState(orbesConversations[0]);
  const [inputValue, setInputValue] = useState('');

  // Sync state if coming from Guides
  useEffect(() => {
    if (passedOrb) {
      const found = orbesConversations.find(o => o.title === passedOrb.title) || orbesConversations[0];
      setActiveConv(found.id);
      setSelectedOrb(found);
    }
  }, [passedOrb]);

  const handleSelectConv = (conv: any) => {
    setActiveConv(conv.id);
    setSelectedOrb(conv);
  };

  type MessageType = {
    id: number;
    text: string | null;
    sender: 'incoming' | 'outgoing' | null;
    meta: string | null;
    date: string | null;
  };

  const messages: MessageType[] = [
    {
      id: 1,
      text: null,
      sender: null,
      meta: null,
      date: 'Today',
    },
    {
      id: 2,
      text: selectedOrb.message,
      sender: 'incoming',
      meta: `${selectedOrb.name} · Now ✓✓`,
      date: null,
    }
  ];

  const quickTags = ['Hello, help me', 'I feel stuck', 'I need clarity', 'Deep reflection'];

  return (
    <div className="admin-wrapper" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Topbar Re-designed for User perspective */}
      <header className="admin-topbar">
        <div className="topbar-left">
          <Link to="/guides" style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none', fontWeight: 500, fontSize: '0.95rem' }}>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back
          </Link>
        </div>
        <div className="topbar-right">
          <div className="topbar-user" style={{ background: 'transparent', border: 'none' }}>
            <div className="topbar-avatar" style={{ background: 'rgba(146, 117, 255, 0.2)', color: 'var(--accent-color)' }}>U</div>
            <div className="topbar-user-info">
              <span className="topbar-user-name">Current User</span>
              <span className="topbar-user-role">Subscription: Initiate</span>
            </div>
          </div>
        </div>
      </header>

      <div className="chat-layout" style={{ flex: 1, overflow: 'hidden' }}>
        
        {/* Sidebar */}
        <aside className="chat-sidebar">
          <div className="chat-tabs">
            <button className="chat-tab active">Your Guides</button>
          </div>

          <div className="chat-search">
            <input className="chat-search-input" type="text" placeholder="Search orb..." />
            <button className="chat-filter-btn" aria-label="Filter">
              <FilterIcon />
            </button>
          </div>

          <div className="chat-list" style={{ overflowY: 'auto' }}>
            {orbesConversations.map((conv) => (
              <div
                key={conv.id}
                className={`chat-item${activeConv === conv.id ? ' active' : ''}`}
                onClick={() => handleSelectConv(conv)}
              >
                <div className="chat-item-avatar" style={{ background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <OrbIcon color={conv.color} size={36} />
                </div>
                <div className="chat-item-content">
                  <div className="chat-item-header">
                    <span className="chat-item-name">{conv.name}</span>
                    <span className="chat-item-time">{conv.time}</span>
                  </div>
                  <div className="chat-item-message">{conv.message}</div>
                  <div className="chat-item-expert" style={{ color: conv.color, opacity: 0.8 }}>{conv.focus}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Chat Panel */}
        <div className="chat-main" style={{ display: 'flex', flexDirection: 'column' }}>
          
          <div className="chat-panel-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
            <div className="chat-panel-user" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <OrbIcon color={selectedOrb.color} size={40} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span className="chat-panel-name" style={{ fontSize: '1.25rem', fontWeight: 500 }}>{selectedOrb.title}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{selectedOrb.focus} · <em>{selectedOrb.voice}</em></span>
              </div>
            </div>
            <div className="chat-panel-actions">
              <button className="chat-action-btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)', border: '1px solid var(--card-border)' }}>
                 View Memory
              </button>
            </div>
          </div>

          <div className="chat-messages" style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            {messages.map((msg) => {
              if (msg.date) {
                return (
                  <div key={msg.id} className="chat-date-divider" style={{ alignSelf: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', margin: '1rem 0' }}>
                    {msg.date}
                  </div>
                );
              }
              return (
                <div key={msg.id} className={`chat-bubble ${msg.sender}`} style={{ display: 'flex', flexDirection: 'column', maxWidth: '70%', alignSelf: msg.sender === 'outgoing' ? 'flex-end' : 'flex-start', marginBottom: '1.5rem' }}>
                  <div className="bubble-text" style={{ background: msg.sender === 'outgoing' ? 'var(--accent-color)' : 'var(--card-bg)', padding: '1rem', borderRadius: '12px', border: msg.sender === 'incoming' ? '1px solid var(--card-border)' : 'none', color: '#fff', fontSize: '1rem', lineHeight: 1.5, wordBreak: 'break-word', width: 'fit-content' }}>
                    {msg.text}
                  </div>
                  <div className="bubble-meta" style={{ fontSize: '0.75rem', color: 'var(--text-dark)', marginTop: '0.5rem', alignSelf: msg.sender === 'outgoing' ? 'flex-end' : 'flex-start' }}>{msg.meta}</div>
                </div>
              );
            })}
          </div>

          <div className="chat-input-area" style={{ padding: '1.5rem 2rem', background: 'var(--bg-color)', borderTop: '1px solid var(--card-border)' }}>
            <div className="chat-tags-row" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', overflowX: 'auto' }}>
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  className="chat-quick-tag"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '0.5rem 1rem', fontSize: '0.85rem', color: 'var(--text-muted)', cursor: 'pointer', whiteSpace: 'nowrap' }}
                  onClick={() => setInputValue(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="chat-input-row" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '0.5rem 1rem' }}>
              <button className="chat-attach-btn" aria-label="Attach" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <PaperclipIcon />
              </button>
              <button className="chat-attach-btn" aria-label="Voice" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <MicIcon />
              </button>
              <input
                className="chat-input"
                style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-main)', fontSize: '1rem', outline: 'none', padding: '0.5rem' }}
                type="text"
                placeholder="Write your message to the orb..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button className="chat-send-btn" aria-label="Send" style={{ background: 'var(--accent-color)', border: 'none', borderRadius: '8px', padding: '0.5rem', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
