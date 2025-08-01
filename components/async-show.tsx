import { useEffect, useState } from "react";

interface AsyncShowProps {
  when: Promise<any>;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

export function AsyncShow({ when, fallback, children }: AsyncShowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.resolve(when).then((result) => {
      setData(result);
      setIsLoading(false);
    });
  }, [when]);

  if (isLoading) return fallback;
  return data ? children : null;
}
