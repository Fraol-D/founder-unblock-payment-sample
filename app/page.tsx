import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        maxWidth: "480px",
        margin: "4rem auto",
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
        Payment Sample
      </h1>
      <p style={{ color: "#4b5563", marginBottom: "1.5rem" }}>
        Demo Next.js checkout application with mocked payments.
      </p>
      <Link
        href="/checkout"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.25rem",
          backgroundColor: "#111827",
          color: "#ffffff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Go to Checkout
      </Link>
    </main>
  );
}
