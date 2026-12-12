
import { useEffect, useState } from 'react';

export function useNurseRegistrationAnimation(loading) {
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
        transitionDelay: `${index * 80}ms`,
        animationDelay: `${index * 80}ms`
    });

    const getInitials = (user) => {
        if (!user) return 'N';

        const first = user.firstName?.charAt(0) || '';
        const last = user.lastName?.charAt(0) || '';

        return (first + last).toUpperCase() || 'N';
    };

    return {
        visible,
        getFieldStyle,
        getInitials
    };
}
