export function parseResponsiveTailwindValue(
  value: {} = {},
  tailwindProperty: string = "",
  specificValue: boolean = false,
): string {
  return Object.entries(value)
    .map(([breakpoint, value]) => {
      const val = specificValue ? `[${value}]` : value;

      const tailwindPropertyPrefix = tailwindProperty
        ? `${tailwindProperty}-`
        : "";

      if (breakpoint === "default") {
        return `${tailwindPropertyPrefix}${val}`;
      }

      return `${breakpoint}:${tailwindPropertyPrefix}${val}`;
    })
    .join(" ");
}
