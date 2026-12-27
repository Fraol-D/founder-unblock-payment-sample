"use client";

import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
  const [paid, setPaid] = useState(false);

  async function handlePay() {
    try {
      const response = await fetch("/api/pay", {
        method: "POST",
      });

      if (response.ok) {
        setPaid(true);
      }
    } catch {
      return;
    }
  }

  return (
    <main
      style={{
        maxWidth: "480px",
        margin: "4rem auto",
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
      }}
    >
      <p style={{ marginTop: 0, marginBottom: "1.5rem" }}>
        <Link href="/" style={{ color: "#2563eb", textDecoration: "none" }}>
          &larr; Back to home
        </Link>
      </p>
      <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Checkout</h1>
      <div
        style={{
          padding: "1rem",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
          marginBottom: "1.5rem",
        }}
      >
        <p style={{ margin: 0, fontWeight: 600 }}>Founder plan — $75</p>
      </div>
      {paid ? (
        <p
          role="status"
          style={{
            color: "#15803d",
            fontWeight: 600,
            margin: 0,
          }}
        >
          Payment successful
        </p>
      ) : (
        <button
          type="button"
          onClick={handlePay}
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1rem",
            fontWeight: 600,
            color: "#ffffff",
            backgroundColor: "#111827",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Pay
        </button>
      )}
    </main>
  );
}
