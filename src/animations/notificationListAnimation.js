
import { useEffect, useState } from 'react';

export function useNotificationListAnimation() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    const getAnimationStyle = (index = 0) => {
        const delay = Math.min(index * 0.10, 1.5);

        return {
            opacity: visible ? 1 : 0,
            transform: visible
                ? 'translate3d(0, 0, 0) scale(1)'
                : 'translate3d(0, 28px, 0) scale(0.97)',
            transition: `
                opacity 0.7s ease ${delay}s,
                transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s
            `,
            willChange: 'transform, opacity'
        };
    };

    return {
        visible,
        getAnimationStyle
    };
}
