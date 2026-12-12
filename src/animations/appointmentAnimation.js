import { useEffect, useState } from 'react';

export function useAppointmentAnimation(loading) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);

        if (loading) return;

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [loading]);

    const getItemStyle = (index) => ({
        animationDelay: `${index * 100}ms`
    });

    return { visible, getItemStyle };
}

export function useAnimatedCount(value, duration = 900) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const target = Number(value) || 0;
        let startTime;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            setCount(Math.round(target * eased));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        const frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [value, duration]);

    return count;
}