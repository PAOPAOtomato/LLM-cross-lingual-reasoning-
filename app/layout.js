export const metadata = {
  title: "MMLU-ProX Dataset Preview",
  description: "Interactive cross-lingual dataset preview for MMLU-ProX",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`* { margin: 0; padding: 0; box-sizing: border-box; }`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
