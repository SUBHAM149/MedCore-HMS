
import { useEffect, useState } from 'react';

export function useDoctorDetailsAnimation(dependency) {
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
