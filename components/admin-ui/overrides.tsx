'use client';

import { AutoField as PuckAutoField } from '@measured/puck';
import { FieldProps } from '@measured/puck';

export function AutoField(props: FieldProps) {
  return <PuckAutoField {...props} />;
}

export function FieldLabel({ label }: { label: string }) {
  return <label className="block text-sm font-semibold mb-1">{label}</label>;
}
