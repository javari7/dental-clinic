import { Header } from "@/components/Header"

export default async function RSLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="mx-auto min-h-dvh w-full max-w-7xl min-w-0">
            <Header />
            <main className="min-w-0 px-3 py-3 sm:px-4 sm:py-4">
                {children}
            </main>
        </div>
    )
}
