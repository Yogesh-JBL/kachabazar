/**
 * Runs once when the Next.js server starts. Registers a handler for unhandled
 * promise rejections from backend API errors so the console isn't spammed.
 */
function isBackendConnectionError(reason) {
  if (!reason) return false;
  const code = reason.code ?? reason.cause?.code;
  const causeCode = reason.cause?.code ?? reason.cause?.cause?.code;
  const isAggregate =
    reason.name === "AggregateError" &&
    (reason.code === "ECONNREFUSED" || (reason.errors && reason.errors.length));
  return (
    code === "ECONNREFUSED" ||
    code === "ERR_NETWORK" ||
    code === "ERR_BAD_RESPONSE" ||
    causeCode === "ECONNRESET" ||
    (reason.message === "fetch failed" && causeCode === "ECONNRESET") ||
    isAggregate
  );
}

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    process.on("unhandledRejection", (reason) => {
      if (isBackendConnectionError(reason)) {
        console.warn(
          "[Store] Backend API unreachable or error (500/ECONNRESET). Start backend: cd backend && npm run dev — or check NEXT_PUBLIC_API_BASE_URL in .env.local"
        );
      }
    });
  }
}
