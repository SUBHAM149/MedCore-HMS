
import { useEffect, useState } from 'react';

export function useNurseDetailsAnimation(dependency) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);

        if (!dependency) return;

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [dependency]);

    // Stagger each information item
    const getStaggerStyle = (index) => ({
        transitionDelay: `${index * 90}ms`,
        animationDelay: `${index * 90}ms`
    });

    // Generate nurse initials
    const getInitials = (firstName, lastName) => {
        const first = firstName?.charAt(0) || '';
        const last = lastName?.charAt(0) || '';

        return (first + last).toUpperCase() || 'N';
    };

    // Format empty values and dates
    const formatValue = (value) => {
        if (value === null || value === undefined || value === '') {
            return '-';
        }

        if (typeof value === 'string' && value.includes('T')) {
            const date = new Date(value);

            if (!Number.isNaN(date.getTime())) {
                return date.toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                });
            }
        }

        return value;
    };

    return {
        visible,
        getStaggerStyle,
        getInitials,
        formatValue
    };
}
