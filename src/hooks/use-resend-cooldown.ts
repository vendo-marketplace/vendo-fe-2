import { useEffect, useState } from 'react';

export const useResendCooldown = (initialCooldown: number = 60) => {
  const [resendCooldown, setResendCooldown] = useState<number>(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [resendCooldown]);

  const startCooldown = (seconds: number = initialCooldown) => {
    setResendCooldown(seconds);
  };

  return { resendCooldown, startCooldown };
};
