/**
 * Register first (import before other app code) so unhandled rejections from
 * backend API errors are caught and don't spam the console.
 */
if (typeof window === "undefined") {
  const seen = new Set();
  process.on("unhandledRejection", (reason) => {
    if (!reason) return;
    const code = reason.code ?? reason.cause?.code;
    const causeCode = reason.cause?.code ?? reason.cause?.cause?.code;
    const isBackendError =
      code === "ECONNREFUSED" ||
      code === "ERR_NETWORK" ||
      code === "ERR_BAD_RESPONSE" ||
      causeCode === "ECONNRESET" ||
      (reason.name === "AggregateError" && (reason.code === "ECONNREFUSED" || (reason.errors && reason.errors.length))) ||
      (reason.message === "fetch failed" && causeCode === "ECONNRESET");
    if (isBackendError) {
      const key = code ?? causeCode ?? "fetch failed";
      if (!seen.has(key)) {
        seen.add(key);
        console.warn(
          "[Store] Backend API unreachable or error (500/ECONNRESET). Start backend: cd backend && npm run dev — or check NEXT_PUBLIC_API_BASE_URL in .env.local"
        );
      }
    }
  });
}
