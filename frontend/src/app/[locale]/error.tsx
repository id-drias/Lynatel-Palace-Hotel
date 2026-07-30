'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  // TODO: localized error screen.
  return <button onClick={reset}>Retry</button>;
}
