"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main">
      <h1>Something went wrong on this page.</h1>
      <p>It is not your fault. Your details were not sent anywhere. You may need to add them again.</p>
      <button type="button" className="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
