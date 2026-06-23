export const metadata = {
  title: "Forum Moderator Toolkit",
  description: "A toolkit page for moderators handling sock puppets and scam accounts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
