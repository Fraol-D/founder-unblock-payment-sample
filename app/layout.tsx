import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Sample",
  description: "Mocked Next.js checkout demo",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
