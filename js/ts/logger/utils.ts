export function Logger(...args: unknown[]) {
  // If only one argument and it's an object/array, stringify it for better readability
  if (
    args.length === 1 &&
    (typeof args[0] === "object" || Array.isArray(args[0]))
  ) {
    console.log(JSON.stringify(args[0], null, 2));
    return;
  }

  // For multiple arguments, log each one with its type and value
  console.log(
    args
      .map((arg, index) => {
        const type = typeof arg;
        let value = arg;

        if (type === "object" || type === "function") {
          try {
            value = JSON.stringify(arg, null, 2);
          } catch (e) {
            value = String(arg);
          }
        }

        return `[${index}] (${type}): ${value}`;
      })
      .join("\n")
  );
}
