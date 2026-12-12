
import { useEffect, useState } from 'react';

export function useNotificationDetailsAnimation() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const animationFrame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(animationFrame);
    }, []);

    const getAnimationStyle = (index = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible
            ? 'translateY(0) scale(1)'
            : 'translateY(25px) scale(0.98)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`
    });

    return {
        visible,
        getAnimationStyle
    };
}
