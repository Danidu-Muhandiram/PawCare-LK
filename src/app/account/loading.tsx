// Shown inside the account layout while a page loads
export default function AccountLoading() {
    return (
        <div role="status" aria-busy="true" className="space-y-4">
            <span className="sr-only">Loading your account...</span>
            <div aria-hidden="true" className="space-y-3 rounded-3xl border border-stone-200 bg-white p-5 motion-safe:animate-pulse md:p-6">
                <div className="h-6 w-40 rounded-lg bg-slate-100" />
                {[0, 1, 2].map(i => <div key={i} className="h-20 rounded-2xl bg-slate-100" />)}
            </div>
        </div>
    )
}
