
import { useEffect, useState } from 'react';

export const useBillingEditAnimation = (loading = false) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (loading) {
            setVisible(false);
            return;
        }

        const animationFrame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(animationFrame);
    }, [loading]);

    const getItemStyle = (index = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(22px)',
        transition: `
            opacity 0.5s ease ${index * 0.12}s,
            transform 0.5s ease ${index * 0.12}s
        `
    });

    return {
        visible,
        getItemStyle
    };
};
