import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUICK_TOPICS, useDrSneha } from '../context/drSnehaStore';
import { DrSnehaAvatar, DrSnehaMessageFeed } from './DrSnehaMessages';
import './DrSnehaChatbot.css';

const HOSPITAL_LINKS = [
    { label: 'Services', path: '/Services' },
    { label: 'Departments', path: '/Departments' },
    { label: 'Doctors', path: '/Doctors' },
    { label: 'Book Visit', path: '/Form_book_appt' },
    { label: 'Sign Up', path: '/Signup' },
    { label: 'Contact', path: '/Contact' }
];

const DrSnehaFullPage = () => {
    const navigate = useNavigate();
    const {
        messages,
        input,
        setInput,
        isLoading,
        setIsWidgetOpen,
        sendMessage,
        resetConversation
    } = useDrSneha();

    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const scrollContainerRef = useRef(null);
    const lastMessageRef = useRef(null);
    const textareaRef = useRef(null);

    useEffect(() => {
        if (!scrollContainerRef.current) {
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
                const targetTop = Math.max(0, lastMessageRef.current.offsetTop - 16);
                container.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [messages, isLoading]);

    useEffect(() => {
        if (textareaRef.current && window.innerWidth >= 768) {
            textareaRef.current.focus();
        }
    }, []);

    const handleSwitchToWidget = () => {
        setIsWidgetOpen(true);
        navigate('/');
    };

    const handleTopicClick = (prompt) => {
        setMobileSidebarOpen(false);
        sendMessage(prompt);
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
        <main className="dr-sneha-full-page">
            <div className="dr-sneha-studio">
                <aside className={`dr-sneha-sidebar ${mobileSidebarOpen ? 'is-mobile-open' : ''}`}>
                    <div className="dr-sneha-sidebar-mobile-head">
                        <span>Dr. Sneha Menu</span>
                        <button
                            type="button"
                            className="dr-sneha-icon-btn"
                            onClick={() => setMobileSidebarOpen(false)}
                            aria-label="Close menu"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="dr-sneha-sidebar-card">
                        <div className="dr-sneha-sidebar-profile">
                            <div className="dr-sneha-avatar-lg">
                                <DrSnehaAvatar />
                                <span className="dr-sneha-avatar-dot" />
                            </div>
                            <div>
                                <h3>Dr. Sneha</h3>
                                <div className="dr-sneha-sidebar-status">
                                    <span className="dr-sneha-pill-dot" />
                                    Online • MediCare Guide
                                </div>
                            </div>
                        </div>
                        <p className="dr-sneha-sidebar-bio">
                            Virtual care desk for MediCare Hospital departments, specialists,
                            general health advice, and appointment booking.
                        </p>
                        <button
                            type="button"
                            className="dr-sneha-sidebar-newbtn"
                            onClick={() => {
                                resetConversation();
                                setMobileSidebarOpen(false);
                            }}
                        >
                            + New Conversation
                        </button>
                    </div>

                    <div>
                        <h4 className="dr-sneha-sidebar-heading">Popular Questions</h4>
                        <div className="dr-sneha-sidebar-topics">
                            {QUICK_TOPICS.map((topic) => (
                                <button
                                    key={topic.prompt}
                                    type="button"
                                    className="dr-sneha-sidebar-topic-btn"
                                    disabled={isLoading}
                                    onClick={() => handleTopicClick(topic.prompt)}
                                >
                                    {topic.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="dr-sneha-sidebar-heading">Quick Navigation</h4>
                        <div className="dr-sneha-sidebar-links">
                            {HOSPITAL_LINKS.map((item) => (
                                <button
                                    key={item.path}
                                    type="button"
                                    className="dr-sneha-sidebar-link-btn"
                                    onClick={() => {
                                        setMobileSidebarOpen(false);
                                        navigate(item.path);
                                    }}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="dr-sneha-sidebar-emergency">
                        <strong>24/7 Emergency Care</strong>
                        Call +123-543-6788 or +111-765-2390
                        <br />
                        City Medical Road, Chandigarh
                    </div>
                </aside>

                <div role="region" className="dr-sneha-workspace" aria-label="Dr. Sneha Full Page Chat">
                    <header className="dr-sneha-workspace-topbar">
                        <div className="dr-sneha-workspace-title">
                            <button
                                type="button"
                                className="dr-sneha-topbar-btn dr-sneha-mobile-drawer-btn"
                                onClick={() => setMobileSidebarOpen((prev) => !prev)}
                            >
                                Menu
                            </button>
                            <div className="dr-sneha-topbar-avatar">
                                <DrSnehaAvatar />
                            </div>
                            <div className="dr-sneha-workspace-title-copy">
                                <h2>Dr. Sneha</h2>
                                <span>MediCare Hospital &amp; Health Assistant</span>
                            </div>
                        </div>

                        <div className="dr-sneha-workspace-actions">
                            <button
                                type="button"
                                className="dr-sneha-topbar-btn"
                                onClick={resetConversation}
                            >
                                Reset
                            </button>
                            <button
                                type="button"
                                className="dr-sneha-topbar-btn"
                                onClick={handleSwitchToWidget}
                            >
                                Mini View
                            </button>
                            <button
                                type="button"
                                className="dr-sneha-topbar-btn is-primary"
                                onClick={() => navigate('/Form_book_appt')}
                            >
                                Book Visit
                            </button>
                        </div>
                    </header>

                    <div className="dr-sneha-workspace-inner">
                        <DrSnehaMessageFeed
                            messages={messages}
                            isLoading={isLoading}
                            onNavigateRoute={(route) => navigate(route)}
                            onSelectPrompt={(prompt) => sendMessage(prompt)}
                            scrollContainerRef={scrollContainerRef}
                            lastMessageRef={lastMessageRef}
                            variant="full"
                        />

                        <div className="dr-sneha-workspace-composer">
                            <div className="dr-sneha-composer">
                                <div className="dr-sneha-input-box">
                                    <textarea
                                        ref={textareaRef}
                                        rows={1}
                                        className="dr-sneha-textarea"
                                        placeholder="Ask Dr. Sneha about MediCare or any health question..."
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
                            <div className="dr-sneha-composer-hint">
                                <span>Press Enter to send • Shift + Enter for new line</span>
                                <span>MediCare Hospital Virtual Care Desk</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default DrSnehaFullPage;
