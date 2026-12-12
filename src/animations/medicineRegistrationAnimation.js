
import { useEffect, useState } from 'react';

export function useMedicineRegistrationAnimation(loading = false) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (loading) return;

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
        transition: `opacity 0.55s ease ${index * 0.09}s, transform 0.55s ease ${index * 0.09}s`
    });

    return { visible, getItemStyle };
}
