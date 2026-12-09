export default function ProductsLoading() {
    return (
        <div className="animate-pulse min-w-4xl">

            <div className="mb-8 h-10 w-48 rounded bg-slate-700" />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                    <div
                        key={index}
                        className="rounded-xl bg-slate-800 p-5"
                    >
                        <div className="h-36 rounded bg-slate-700" />

                        <div className="mt-5 h-5 w-3/4 rounded
                                        bg-slate-700" />

                        <div className="mt-3 h-5 w-1/3 rounded
                                        bg-slate-700" />

                        <div className="mt-5 h-10 rounded
                                        bg-slate-700" />
                    </div>
                ))}
            </div>
        </div>
    );
}