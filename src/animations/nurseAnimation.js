
import { useEffect, useState } from 'react';

export function useNurseAnimation(dependency = false) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (dependency) return;

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [dependency]);

    return visible;
}
