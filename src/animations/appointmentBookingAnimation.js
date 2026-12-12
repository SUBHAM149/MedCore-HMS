import { useEffect, useState } from 'react';

export function useAppointmentBookingAnimation(loading) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);

        if (loading) return;

        const frame = requestAnimationFrame(() => setVisible(true));

        return () => cancelAnimationFrame(frame);
    }, [loading]);

    const getFieldStyle = (index) => ({
        animationDelay: `${index * 90}ms`
    });

    return { visible, getFieldStyle };
}