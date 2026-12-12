
import { useEffect, useState } from 'react';

export function useMedicineDetailsAnimation(loading = false) {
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

    const getItemStyle = (index) => ({
        opacity: visible ? 1 : 0,
        transform: visible
            ? 'translateY(0) scale(1)'
            : 'translateY(24px) scale(0.98)',
        transition: `
            opacity 0.55s ease ${index * 0.08}s,
            transform 0.55s ease ${index * 0.08}s
        `
    });

    return {
        visible,
        getItemStyle
    };
}
