# Development Utils

A collection of utility functions for TypeScript/JavaScript development.

## Installation

an npx install script coming soon (similar to shadcn)!!!

## Date Formatting Utility

The `formatReadableDate` function provides flexible date formatting with support for various tokens.

### Usage

```typescript
import { formatReadableDate } from "@your-username/development-utils";

// Basic usage
formatReadableDate("2025-09-03"); // 'Wed 03, Sep'

// Custom format
formatReadableDate("2025-09-03T14:30:00", "dddd, MMMM D, YYYY"); // 'Wednesday, September 3, 2025'

// Time formatting
formatReadableDate("2025-09-03T14:30:00", "h:mm A"); // '2:30 PM'
```

### Format Tokens

| Token | Output    | Description          |
| ----- | --------- | -------------------- |
| dddd  | Wednesday | Full day name        |
| ddd   | Wed       | Short day name       |
| DD    | 03        | Day of month (01-31) |
| D     | 3         | Day of month (1-31)  |
| MMMM  | September | Full month name      |
| MMM   | Sep       | Short month name     |
| MM    | 09        | Month number (01-12) |
| M     | 9         | Month number (1-12)  |
| YYYY  | 2025      | Full year            |
| YY    | 25        | Short year           |
| HH    | 14        | 24-hour (00-23)      |
| H     | 14        | 24-hour (0-23)       |
| hh    | 02        | 12-hour (01-12)      |
| h     | 2         | 12-hour (1-12)       |
| mm    | 30        | Minutes (00-59)      |
| m     | 30        | Minutes (0-59)       |
| ss    | 00        | Seconds (00-59)      |
| s     | 0         | Seconds (0-59)       |
| A     | PM        | AM/PM                |
| a     | pm        | am/pm                |

### Common Use Cases

1. **Displaying Relative Dates**

   ```typescript
   // Today's date in a friendly format
   formatReadableDate(new Date().toISOString(), "dddd, MMMM D, YYYY");
   // Example: 'Tuesday, September 3, 2025'
   ```

2. **Form Submission Timestamps**

   ```typescript
   // Format form submission time
   formatReadableDate(new Date().toISOString(), "YYYY-MM-DD HH:mm:ss");
   // Example: '2025-09-03 14:30:00'
   ```

3. **User-Friendly Dates**

   ```typescript
   // User profile last seen
   formatReadableDate(
     "2025-09-03T14:30:00",
     "Last seen: MMM D, YYYY [at] h:mm A"
   );
   // Example: 'Last seen: Sep 3, 2025 at 2:30 PM'
   ```

4. **File Naming**
   ```typescript
   // Generate timestamped filenames
   const timestamp = formatReadableDate(new Date(), "YYYY-MM-DD_HH-mm-ss");
   const filename = `backup_${timestamp}.json`;
   // Example: 'backup_2025-09-03_14-30-00.json'
   ```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
