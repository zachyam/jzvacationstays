import { useEffect, useId, useRef, useState } from "react";

// The vendor loader initializes one widget at a time. Let an in-flight load
// finish before initializing again after client-side navigation.
let initialization = Promise.resolve();

export function HospitableWidget() {
  const containerId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    setStatus("loading");

    initialization = initialization.then(
      () =>
        new Promise<void>((resolve) => {
          if (cancelled) {
            resolve();
            return;
          }

          const script = document.createElement("script");
          script.src = "https://cdn.hsptb.com/direct-booking-widget/widget-loader.prod.js";
          script.async = true;
          script.dataset.siteUuid = "a36996ca-c8c1-4303-9596-f087e60a4647";
          script.dataset.propertyId = "1396094";
          script.dataset.theme = "multi";
          script.dataset.container = containerId;

          const finish = (nextStatus: "ready" | "error") => {
            window.removeEventListener("hospitable:widget-loader:ready", handleReady);
            script.remove();
            if (!cancelled) setStatus(nextStatus);
            resolve();
          };
          const handleReady = () => {
            finish(container.querySelector("iframe") ? "ready" : "error");
          };

          window.addEventListener("hospitable:widget-loader:ready", handleReady);
          script.onerror = () => finish("error");
          // Keep the loader attached until initialization finishes, even if the
          // guest navigates away while Hospitable is checking its configuration.
          document.body.appendChild(script);
        }),
    );

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [containerId, attempt]);

  return (
    <div>
      {status === "loading" && (
        <p role="status" className="py-8 text-center text-stone-500">
          Loading availability…
        </p>
      )}
      {status === "error" && (
        <div role="alert" className="py-8 text-center">
          <p className="mb-4 text-stone-600">
            We couldn’t load online booking. Please try again.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="rounded-full bg-sky-600 px-6 py-3 font-medium text-white transition-colors hover:bg-sky-700"
          >
            Try again
          </button>
        </div>
      )}
      <div id={containerId} ref={containerRef} />
      <noscript>Please enable JavaScript to check availability and book your stay.</noscript>
    </div>
  );
}
