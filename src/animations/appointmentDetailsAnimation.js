import { useEffect, useState } from 'react';

export function useAppointmentDetailsAnimation(loading) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);

        if (loading) return;

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [loading]);

    const getFieldStyle = (index) => ({
        animationDelay: `${index * 100}ms`
    });

    return { visible, getFieldStyle };
}