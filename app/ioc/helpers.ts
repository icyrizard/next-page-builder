import container from "./container";

export function getService<T extends { new (...args: any[]): any }>(
  ServiceClass: T,
): InstanceType<T> {
  return container.get<T>(ServiceClass) as InstanceType<T>;
}
