import { useEffect, useEffectEvent } from "react";

export default function useInterval(callback: () => void, delay: number) {
  const onTick = useEffectEvent(callback);

  useEffect(() => {
    const id = setInterval(onTick, delay);

    return () => clearInterval(id);
  }, [delay]);
}
