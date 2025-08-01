import { SessionProvider } from "next-auth/react";

interface SessionProps {
  children: React.ReactNode;
}

export function SessionComponent({ children }: SessionProps) {
  return <SessionProvider>{children}</SessionProvider>;
}
