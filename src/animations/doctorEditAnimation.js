
import { useEffect, useState } from 'react';

export function useDoctorEditAnimation(dependency) {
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
