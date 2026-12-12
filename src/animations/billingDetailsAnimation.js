
import { useEffect, useState } from 'react';

export function useBillingDetailsAnimation(loading) {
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
