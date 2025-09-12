# Logger Utility

A simple yet powerful logging utility for cli based applications that provides enhanced console logging capabilities with type information and pretty-printing for objects and arrays.

## Features

- Automatically detects and pretty-prints objects and arrays.0
- Shows data types for each logged value
- Handles single and multiple arguments
- Safe stringification of complex objects
- Preserves the original console.log behavior for primitive values

## Installation

```bash
npm install @your-org/logger
```

## Usage

### Basic Usage

```typescript
import { Logger } from "@your-org/logger";

// Log primitive values
Logger("Hello World");
Logger(42);
Logger(true);

// Log objects and arrays with pretty-printing
Logger({ name: "John", age: 30 });
Logger([1, 2, 3, { key: "value" }]);

// Log multiple values with type information
Logger("User:", { name: "Alice" }, ["admin", "user"], 42);
```

### Output Examples

```
// Single primitive
Logger('Hello');
// Output: Hello

// Single object
Logger({ name: 'John' });
// Output: {
//   "name": "John"
// }

// Multiple values
Logger('User:', { name: 'Alice' }, 42);
// Output:
// [0] (string): User:
// [1] (object): {
//   "name": "Alice"
// }
// [2] (number): 42
```

## API

### `Logger(...args: unknown[]): void`

Logs the provided arguments to the console with enhanced formatting.

#### Parameters

- `...args`: Values to be logged. Can be of any type.

#### Behavior

- If no arguments are provided, logs "No data provided to logger"
- If a single object or array is provided, pretty-prints it with JSON.stringify
- If multiple arguments are provided, logs each with its index, type, and value
- Handles circular references safely by falling back to String()

## License

MIT
