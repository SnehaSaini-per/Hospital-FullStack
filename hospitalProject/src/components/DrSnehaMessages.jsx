import React, { useState } from 'react';
import drSnehaAvatarImg from '../assets/dr-sneha-avatar.jpg';
import { QUICK_TOPICS } from '../context/drSnehaStore';

const ROUTE_LABELS = {
    '/': 'Home',
    '/Index': 'Home',
    '/About': 'About Us',
    '/Services': 'Services',
    '/Departments': 'Departments',
    '/Doctors': 'Doctors',
    '/Contact': 'Contact Us',
    '/Signup': 'Sign Up',
    '/Login': 'Login',
    '/Form_book_appt': 'Book Appointment'
};

const ROUTE_PATTERN = /(\/(?:Form_book_appt|Departments|Services|Doctors|Contact|About|Signup|Login|Index)(?![A-Za-z0-9_]))/g;

export function DrSnehaAvatar({ className = '' }) {
    return (
        <img
            src={drSnehaAvatarImg}
            alt="Dr. Sneha"
            className={`dr-sneha-avatar-img ${className}`.trim()}
            draggable={false}
        />
    );
}

export function DrSnehaMessageFeed({
    messages,
    isLoading,
    onNavigateRoute,
    onSelectPrompt,
    scrollContainerRef,
    lastMessageRef,
    variant = 'widget'
}) {
    const [copiedId, setCopiedId] = useState(null);

    const handleCopy = async (id, text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
        } catch {
            setCopiedId(null);
        }
    };

    const renderRouteTokens = (text, keyPrefix) => {
        const cleaned = text.replace(
            /`(\/(?:Form_book_appt|Departments|Services|Doctors|Contact|About|Signup|Login|Index))`/g,
            '$1'
        );
        const parts = cleaned.split(ROUTE_PATTERN);
        return parts.map((part, i) => {
            if (ROUTE_LABELS[part]) {
                return (
                    <button
                        key={`${keyPrefix}-${i}`}
                        type="button"
                        className="dr-sneha-route-chip"
                        onClick={() => onNavigateRoute(part)}
                    >
                        {ROUTE_LABELS[part]} ↗
                    </button>
                );
            }
            return <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>;
        });
    };

    const renderInlineTokens = (text) => {
        const boldSegments = text.split(/(\*\*[^*]+\*\*)/g);
        return boldSegments.map((segment, idx) => {
            if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
                return <strong key={idx}>{renderRouteTokens(segment.slice(2, -2), `b-${idx}`)}</strong>;
            }
            return <React.Fragment key={idx}>{renderRouteTokens(segment, `t-${idx}`)}</React.Fragment>;
        });
    };

    const renderFormattedContent = (content) => {
        const lines = content.split('\n');
        return lines.map((line, index) => {
            const trimmed = line.trim();
            if (!trimmed) {
                return null;
            }

            const bulletMatch = trimmed.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
            if (bulletMatch) {
                return (
                    <div key={index} className="dr-sneha-bullet-item">
                        <span className="dr-sneha-bullet-dot" />
                        <span>{renderInlineTokens(bulletMatch[1])}</span>
                    </div>
                );
            }

            return (
                <p key={index} className="dr-sneha-rich-line">
                    {renderInlineTokens(trimmed)}
                </p>
            );
        });
    };

    const showStarterGrid = messages.length <= 1 && !isLoading;

    return (
        <div
            ref={scrollContainerRef}
            className={`dr-sneha-messages ${variant === 'full' ? 'is-full' : ''}`}
        >
            <div className="dr-sneha-messages-inner">
                {variant === 'full' && showStarterGrid && (
                    <div className="dr-sneha-full-hero">
                        <div className="dr-sneha-full-hero-avatar">
                            <DrSnehaAvatar />
                        </div>
                        <div className="dr-sneha-full-hero-copy">
                            <span className="dr-sneha-full-hero-badge">MediCare Virtual Care Desk</span>
                            <h2>How can Dr. Sneha help you today?</h2>
                            <p>
                                Ask about MediCare services, departments, doctors, appointment booking,
                                hospital recommendations, or general health guidance.
                            </p>
                        </div>
                    </div>
                )}

                {messages.map((msg, index) => (
                    <div
                        key={msg.id}
                        ref={index === messages.length - 1 ? lastMessageRef : null}
                        className={`dr-sneha-msg-row ${msg.role === 'user' ? 'is-user' : 'is-assistant'} ${msg.isError ? 'is-error' : ''}`}
                    >
                        {msg.role === 'assistant' && (
                            <div className="dr-sneha-msg-avatar">
                                <DrSnehaAvatar />
                            </div>
                        )}
                        <div className="dr-sneha-bubble-wrap">
                            <div className="dr-sneha-bubble">
                                {msg.role === 'assistant'
                                    ? renderFormattedContent(msg.content)
                                    : msg.content}
                            </div>
                            <div className="dr-sneha-msg-meta">
                                <span className="dr-sneha-msg-time">{msg.time}</span>
                                {msg.role === 'assistant' && !msg.isError && (
                                    <button
                                        type="button"
                                        className="dr-sneha-copy-btn"
                                        onClick={() => handleCopy(msg.id, msg.content)}
                                        title="Copy response"
                                    >
                                        {copiedId === msg.id ? 'Copied' : 'Copy'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {showStarterGrid && (
                    <div className={`dr-sneha-starter-grid ${variant === 'full' ? 'is-full' : ''}`}>
                        {QUICK_TOPICS.map((topic) => (
                            <button
                                key={topic.prompt}
                                type="button"
                                className="dr-sneha-starter-card"
                                onClick={() => onSelectPrompt(topic.prompt)}
                            >
                                <span className="dr-sneha-starter-title">{topic.label}</span>
                                <span className="dr-sneha-starter-sub">{topic.tag}</span>
                            </button>
                        ))}
                    </div>
                )}

                {isLoading && (
                    <div className="dr-sneha-msg-row is-assistant">
                        <div className="dr-sneha-msg-avatar">
                            <DrSnehaAvatar />
                        </div>
                        <div className="dr-sneha-typing" aria-label="Dr. Sneha is typing">
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
