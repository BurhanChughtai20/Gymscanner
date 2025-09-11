import clsx from "clsx"; // runtime value
import type { ClassValue } from "clsx"; // type
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
