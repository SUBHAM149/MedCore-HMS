
import { useEffect, useState } from 'react';

export function usePatientRegistrationAnimation() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            setVisible(true);
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    return visible;
}
