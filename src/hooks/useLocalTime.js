import { useEffect, useState } from 'react';

export function useLocalTime() {
  const [timeStr, setTimeStr] = useState('--:--');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('--:--');
      }
    };
    format();
    const id = setInterval(format, 15000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}
