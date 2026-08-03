import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(thousands: number): string {
  if (thousands >= 1000) {
    return `u$s ${(thousands / 1000).toFixed(1)}M`;
  }
  return `u$s ${Math.round(thousands)}k`;
}

export function initials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}
