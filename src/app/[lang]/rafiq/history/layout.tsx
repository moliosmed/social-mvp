// History is a private user page — keep it out of search indexes.
export const metadata = { robots: { index: false, follow: true } }

export default function HistoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
