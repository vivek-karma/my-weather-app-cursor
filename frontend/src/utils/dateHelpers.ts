/**
 * Date/Time Utilities
 */

import { format, differenceInDays } from 'date-fns';

/**
 * Format date to display format
 * @param date - Date to format
 * @returns - Formatted date string
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMMM d, yyyy');
}

/**
 * Format date to short format
 * @param date - Date to format
 * @returns - Formatted date string (e.g., "1/15")
 */
export function formatDateShort(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  return `${month}/${day}`;
}

/**
 * Get relative date description
 * @param date - Date to describe
 * @returns - Relative description (e.g., "2 days ago")
 */
export function getRelativeDateDescription(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const days = differenceInDays(today, dateObj);

  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days === -1) return 'Tomorrow';
  if (days > 0) return `${days} days ago`;
  return `in ${Math.abs(days)} days`;
}

/**
 * Get week day name
 * @param date - Date to get day name for
 * @returns - Day name (e.g., "Monday")
 */
export function getDayName(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'EEEE');
}

/**
 * Get month name
 * @param date - Date to get month name for
 * @returns - Month name (e.g., "January")
 */
export function getMonthName(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMMM');
}

/**
 * Check if date is today
 * @param date - Date to check
 * @returns - Boolean indicating if date is today
 */
export function isToday(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return dateObj.toDateString() === today.toDateString();
}
