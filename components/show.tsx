type ShowProps = {
  when: boolean | undefined | null;
  fallback?: React.ReactNode;
  children: React.ReactNode;
};

export function Show<T>({ when, fallback = null, children }: ShowProps) {
  return when ? children : fallback;
}
