import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (amount: number | string) => {
  const numericAmount = Math.round(typeof amount === 'string' ? parseFloat(amount) : amount);
  
  // Format to CLP string without symbol first to apply custom regex for dots
  const formatted = new Intl.NumberFormat('es-CL', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericAmount);

  // Guarantee dots as thousands separators and prepend $
  return `$${formatted.replace(/\./g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
};
