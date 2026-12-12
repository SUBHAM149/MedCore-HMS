
import { useEffect, useState } from 'react';

export function useMedicalRecordListAnimation(loading = false) {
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
            : 'translateY(22px) scale(0.98)',
        transition: `opacity 600ms ease ${Math.min(index, 12) * 70}ms, transform 600ms ease ${Math.min(index, 12) * 70}ms`
    });

    return { visible, getItemStyle };
}
