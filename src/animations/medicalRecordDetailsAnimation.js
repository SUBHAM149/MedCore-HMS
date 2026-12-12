
import { useEffect, useState } from 'react';

export function useMedicalRecordDetailsAnimation(loading = false) {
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
            : 'translateY(25px) scale(0.98)',
        transition: `opacity 650ms ease ${index * 130}ms, transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 130}ms`
    });

    return { visible, getItemStyle };
}
