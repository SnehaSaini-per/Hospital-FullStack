import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDrSneha } from '../context/drSnehaStore';
import { DrSnehaAvatar, DrSnehaMessageFeed } from './DrSnehaMessages';
import './DrSnehaChatbot.css';

const DrSnehaChatbot = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {
        messages,
        input,
        setInput,
        isLoading,
        isWidgetOpen,
        setIsWidgetOpen,
        sendMessage,
        resetConversation
    } = useDrSneha();

    const [isLarge, setIsLarge] = useState(false);
    const [showGreetingPill, setShowGreetingPill] = useState(true);
    const scrollContainerRef = useRef(null);
    const lastMessageRef = useRef(null);
    const textareaRef = useRef(null);

    const isFullPageRoute =
        location.pathname === '/dr-sneha' || location.pathname === '/chat';

    useEffect(() => {
        if (!isWidgetOpen || isFullPageRoute || !scrollContainerRef.current) {
            return;
        }
        const container = scrollContainerRef.current;
        const lastMsg = messages[messages.length - 1];
        const frame = requestAnimationFrame(() => {
            if (messages.length <= 1 && !isLoading) {
                container.scrollTo({ top: 0 });
                return;
            }
            if (isLoading || (lastMsg && lastMsg.role === 'user')) {
                container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
                return;
            }
            if (lastMessageRef.current) {
                const targetTop = Math.max(0, lastMessageRef.current.offsetTop - 12);
                container.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [messages, isLoading, isWidgetOpen, isFullPageRoute]);

    useEffect(() => {
        if (isWidgetOpen && !isFullPageRoute && textareaRef.current && window.innerWidth >= 768) {
            textareaRef.current.focus();
        }
    }, [isWidgetOpen, isFullPageRoute]);

    if (isFullPageRoute) {
        return null;
    }

    const toggleOpen = () => {
        setIsWidgetOpen((prev) => !prev);
        setShowGreetingPill(false);
    };

    const handleOpenFullPage = () => {
        setIsWidgetOpen(false);
        setShowGreetingPill(false);
        navigate('/dr-sneha');
    };

    const handleNavigateRoute = (route) => {
        navigate(route);
        if (window.innerWidth < 640) {
            setIsWidgetOpen(false);
        }
    };

    const handleInputChange = (e) => {
        setInput(e.target.value);
        e.target.style.height = 'auto';
        e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`;
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleSendClick = () => {
        sendMessage();
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    return (
        <div className="dr-sneha-root" aria-live="polite">
            {isWidgetOpen && (
                <div
                    role="dialog"
                    className={`dr-sneha-window ${isLarge ? 'is-large' : ''}`}
                    aria-label="Dr. Sneha MediCare Virtual Assistant"
                >
                    <header className="dr-sneha-header">
                        <div className="dr-sneha-header-left">
                            <div className="dr-sneha-avatar-lg">
                                <DrSnehaAvatar />
                                <span className="dr-sneha-avatar-dot" />
                            </div>
                            <div className="dr-sneha-title-group">
                                <h4 className="dr-sneha-title">Dr. Sneha</h4>
                                <p className="dr-sneha-subtitle">MediCare AI Care Guide</p>
                            </div>
                        </div>

                        <div className="dr-sneha-header-actions">
                            <button
                                type="button"
                                className="dr-sneha-icon-btn dr-sneha-size-btn"
                                onClick={() => setIsLarge((prev) => !prev)}
                                title={isLarge ? 'Compact size' : 'Large size'}
                                aria-label={isLarge ? 'Compact chat size' : 'Large chat size'}
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    {isLarge ? (
                                        <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" />
                                    ) : (
                                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                                    )}
                                </svg>
                            </button>

                            <button
                                type="button"
                                className="dr-sneha-pill-action"
                                onClick={handleOpenFullPage}
                                title="Open full-page chat"
                                aria-label="Open Dr. Sneha in full page"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="3" />
                                    <path d="M9 3v18" />
                                </svg>
                                <span className="dr-sneha-pill-label">Full Page</span>
                            </button>

                            <button
                                type="button"
                                className="dr-sneha-icon-btn"
                                onClick={resetConversation}
                                title="New conversation"
                                aria-label="Reset conversation"
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                </svg>
                            </button>

                            <button
                                type="button"
                                className="dr-sneha-icon-btn"
                                onClick={toggleOpen}
                                title="Close chat"
                                aria-label="Close Dr. Sneha chat"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </header>

                    <DrSnehaMessageFeed
                        messages={messages}
                        isLoading={isLoading}
                        onNavigateRoute={handleNavigateRoute}
                        onSelectPrompt={(prompt) => sendMessage(prompt)}
                        scrollContainerRef={scrollContainerRef}
                        lastMessageRef={lastMessageRef}
                        variant="widget"
                    />

                    <div className="dr-sneha-composer">
                        <div className="dr-sneha-input-box">
                            <textarea
                                ref={textareaRef}
                                rows={1}
                                className="dr-sneha-textarea"
                                placeholder="Ask Dr. Sneha..."
                                value={input}
                                maxLength={1000}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                disabled={isLoading}
                            />
                        </div>
                        <button
                            type="button"
                            className="dr-sneha-send-btn"
                            onClick={handleSendClick}
                            disabled={isLoading || !input.trim()}
                            aria-label="Send message"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 2L11 13" />
                                <path d="M22 2L15 22l-4-9-9-4 20-7z" />
                            </svg>
                        </button>
                    </div>

                    <div className="dr-sneha-footer-note">
                        MediCare Hospital Assistant • Emergency: +123-543-6788
                    </div>
                </div>
            )}

            <div className={`dr-sneha-launcher-wrap ${isWidgetOpen ? 'is-hidden-mobile' : ''}`}>
                {!isWidgetOpen && showGreetingPill && (
                    <button
                        type="button"
                        className="dr-sneha-greeting-pill"
                        onClick={toggleOpen}
                    >
                        <span className="dr-sneha-pill-dot" />
                        Ask Dr. Sneha
                    </button>
                )}

                <button
                    type="button"
                    className={`dr-sneha-launcher ${isWidgetOpen ? 'is-open' : ''}`}
                    onClick={toggleOpen}
                    aria-label={isWidgetOpen ? 'Close Dr. Sneha chatbot' : 'Open Dr. Sneha chatbot'}
                    aria-expanded={isWidgetOpen}
                >
                    {isWidgetOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <>
                            <DrSnehaAvatar className="is-launcher" />
                            <span className="dr-sneha-launcher-badge" />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default DrSnehaChatbot;
