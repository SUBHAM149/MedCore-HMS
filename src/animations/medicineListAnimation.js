
import { useEffect, useState } from 'react';

export const useMedicineListAnimation = (loading = false) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (loading) {
            setVisible(false);
            return;
        }

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [loading]);

    const getItemStyle = (index = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible
            ? 'translateY(0) scale(1)'
            : 'translateY(22px) scale(0.98)',
        transition: `
            opacity 0.55s ease ${Math.min(index * 0.07, 0.8)}s,
            transform 0.55s ease ${Math.min(index * 0.07, 0.8)}s
        `
    });

    return {
        visible,
        getItemStyle
    };
};
