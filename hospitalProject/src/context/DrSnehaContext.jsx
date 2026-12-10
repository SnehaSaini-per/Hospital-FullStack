import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sendMessageToDrSneha } from '../services/chatApi';
import { DrSnehaContext } from './drSnehaStore';

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createMessage(role, content, isError = false) {
    return {
        id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role,
        content,
        time: formatTime(new Date()),
        isError
    };
}

function createWelcomeMessage() {
    return createMessage(
        'assistant',
        "Hello! I'm **Dr. Sneha**, your MediCare Hospital assistant. I can help you explore our services, departments, specialists, opening hours, and appointment booking process."
    );
}

export function DrSnehaProvider({ children }) {
    const location = useLocation();
    const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isWidgetOpen, setIsWidgetOpen] = useState(false);
    const abortRef = useRef(null);

    useEffect(() => {
        return () => {
            if (abortRef.current) {
                abortRef.current.abort();
            }
        };
    }, []);

    const resetConversation = useCallback(() => {
        if (abortRef.current) {
            abortRef.current.abort();
        }
        setIsLoading(false);
        setMessages([createWelcomeMessage()]);
    }, []);

    const sendMessage = useCallback(
        async (overrideText) => {
            const rawText = typeof overrideText === 'string' ? overrideText : input;
            const trimmed = rawText.trim();
            if (!trimmed || isLoading) {
                return;
            }

            const userMessage = createMessage('user', trimmed);
            const historyPayload = messages
                .filter((msg) => !msg.isError)
                .slice(-10)
                .map((msg) => ({ role: msg.role, content: msg.content }));

            setMessages((prev) => [...prev, userMessage]);
            if (typeof overrideText !== 'string') {
                setInput('');
            }
            setIsLoading(true);

            const controller = new AbortController();
            abortRef.current = controller;

            try {
                const data = await sendMessageToDrSneha({
                    message: trimmed,
                    history: historyPayload,
                    context: { currentPage: location.pathname },
                    signal: controller.signal
                });

                setMessages((prev) => [...prev, createMessage('assistant', data.reply)]);
            } catch (err) {
                if (err.name === 'AbortError') {
                    return;
                }
                setMessages((prev) => [
                    ...prev,
                    createMessage(
                        'assistant',
                        err.message || 'Unable to connect to Dr. Sneha right now.',
                        true
                    )
                ]);
            } finally {
                setIsLoading(false);
                abortRef.current = null;
            }
        },
        [input, isLoading, location.pathname, messages]
    );

    const value = {
        messages,
        input,
        setInput,
        isLoading,
        isWidgetOpen,
        setIsWidgetOpen,
        sendMessage,
        resetConversation
    };

    return <DrSnehaContext.Provider value={value}>{children}</DrSnehaContext.Provider>;
}
