import { createContext, useContext } from 'react';

export const DrSnehaContext = createContext(null);

export const QUICK_TOPICS = [
    {
        label: 'Departments & Care',
        prompt: 'What departments do you have?',
        tag: 'Cardiology, Neurology & more'
    },
    {
        label: 'Book Appointment',
        prompt: 'How do I book an appointment?',
        tag: 'Step-by-step guide'
    },
    {
        label: 'Our Doctors',
        prompt: 'Tell me about MediCare doctors',
        tag: 'Specialists & roles'
    },
    {
        label: 'Hours & Location',
        prompt: 'Hospital hours & contact info',
        tag: 'Address, phone & timings'
    }
];

export function useDrSneha() {
    const ctx = useContext(DrSnehaContext);
    if (!ctx) {
        throw new Error('useDrSneha must be used within DrSnehaProvider');
    }
    return ctx;
}
