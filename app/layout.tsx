export const metadata = {
  title: 'Business Travel Agent',
  description: 'AI Travel Agent for Business Professionals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
