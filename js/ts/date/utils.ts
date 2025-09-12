/**
 * Formats a date string into a human-readable format using customizable tokens.
 *
 * @example
 * // Basic usage
 * formatReadableDate('2025-09-03', 'dddd, MMMM D, YYYY') // 'Wednesday, September 3, 2025'
 * formatReadableDate('2025-09-03T14:30:00', 'h:mm A')     // '2:30 PM'
 *
 * @param dateInput - The date string to format. If it contains spaces, returns as-is.
 * @param format - The format string using tokens (defaults to 'ddd DD, MMM').
 *                 Available tokens:
 *                 - dddd: Full day name (e.g., 'Monday')
 *                 - ddd: Short day name (e.g., 'Mon')
 *                 - DD: Day of month (01-31)
 *                 - D: Day of month (1-31)
 *                 - MMMM: Full month name (e.g., 'January')
 *                 - MMM: Short month name (e.g., 'Jan')
 *                 - MM: Month number (01-12)
 *                 - M: Month number (1-12)
 *                 - YYYY: Full year (e.g., '2025')
 *                 - YY: Short year (e.g., '25')
 *                 - HH: 24-hour (00-23)
 *                 - H: 24-hour (0-23)
 *                 - hh: 12-hour (01-12)
 *                 - h: 12-hour (1-12)
 *                 - mm: Minutes (00-59)
 *                 - m: Minutes (0-59)
 *                 - ss: Seconds (00-59)
 *                 - s: Seconds (0-59)
 *                 - A: AM/PM
 *                 - a: am/pm
 * @returns Formatted date string or empty string if dateInput is falsy
 */

function formatReadableDate(
  dateInput: string,
  format: DateFormatString = "ddd DD, MMM"
): string {
  if (!dateInput) return "";
  if (dateInput.includes(" ")) return dateInput;
  const date = new Date(dateInput);

  const dayNamesShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayNamesLong = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const monthNamesShort = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthNamesLong = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const ampm = hours >= 12 ? "PM" : "AM";
  const twelveHour = hours % 12 || 12;

  const replacements: Record<DateFormatToken, string | number> = {
    dddd: dayNamesLong[date.getDay()],
    ddd: dayNamesShort[date.getDay()],
    DD: String(date.getDate()).padStart(2, "0"),
    D: date.getDate(),
    MMMM: monthNamesLong[date.getMonth()],
    MMM: monthNamesShort[date.getMonth()],
    MM: String(date.getMonth() + 1).padStart(2, "0"),
    M: date.getMonth() + 1,
    YYYY: date.getFullYear(),
    YY: String(date.getFullYear()).slice(-2),
    HH: String(hours).padStart(2, "0"),
    H: hours,
    hh: String(twelveHour).padStart(2, "0"),
    h: twelveHour,
    mm: String(minutes).padStart(2, "0"),
    m: minutes,
    ss: String(seconds).padStart(2, "0"),
    s: seconds,
    A: ampm,
    a: ampm.toLowerCase(),
  };

  return format.replace(
    /dddd|ddd|DD|D|MMMM|MMM|MM|M|YYYY|YY|HH|H|hh|h|mm|m|ss|s|A|a/g,
    (token) => String(replacements[token as DateFormatToken] || token)
  );
}

type DateFormatToken =
  | "dddd" // full day name (e.g. Monday)
  | "ddd" // short day name (e.g. Mon)
  | "DD" // day with leading zero (e.g. 06)
  | "D" // day without leading zero (e.g. 6)
  | "MMMM" // full month name (e.g. January)
  | "MMM" // short month name (e.g. Jan)
  | "MM" // month with leading zero (e.g. 01)
  | "M" // month without leading zero (e.g. 1)
  | "YYYY" // full year (e.g. 2025)
  | "YY"
  | "HH"
  | "H"
  | "hh"
  | "h"
  | "mm"
  | "m"
  | "ss"
  | "s"
  | "A"
  | "a";

type DateFormatString =
  | "ddd DD, MMM"
  | "MMMM DD, YYYY"
  | "DD/MM/YYYY"
  | "YYYY-MM-DD"
  | "dddd, MMMM D, YYYY"
  | "YYYY-MM-DD HH:mm:ss"
  | "MM/DD/YYYY hh:mm A"
  | "DD MMM YYYY, hh:mm A"
  | string; // Allow custom string as fallback if you want flexibility
