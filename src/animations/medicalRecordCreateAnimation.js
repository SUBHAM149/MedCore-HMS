
import { useEffect, useState } from 'react';

export function useMedicalRecordCreateAnimation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const getAnimationStyle = (index = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(22px)',
    transition: `
      opacity 0.55s ease ${index * 0.12}s,
      transform 0.55s ease ${index * 0.12}s
    `
  });

  return {
    visible,
    getAnimationStyle
  };
}
