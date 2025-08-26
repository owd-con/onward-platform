export const currencyFormat = (
  value: string | number | null | undefined,
  usingText = true,
  prefix: string = "Rp",
  nullText = "-"
): string => {
  const p = usingText ? prefix : "";

  const num =
    typeof value === "string" ? parseInt(value.replace(/[^\d]/g, "")) : value;

  if (isNaN(num as number)) return nullText;

  return `${p}${new Intl.NumberFormat("id-ID").format(num as number)}`;
};
