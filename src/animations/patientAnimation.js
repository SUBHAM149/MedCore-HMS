
import { useEffect, useState } from 'react';

export function usePatientAnimation(dependency) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);

        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, [dependency]);

    return visible;
}
