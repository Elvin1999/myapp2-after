export default function ProductSkeleton() {
    return (
        <div className="animate-pulse rounded-2xl
                        border border-slate-700
                        bg-slate-800 p-4">

            <div className="aspect-[4/3] rounded-xl
                            bg-slate-700" />

            <div className="mt-5 h-5 w-3/4
                            rounded bg-slate-700" />

            <div className="mt-3 h-4 w-1/2
                            rounded bg-slate-700" />

            <div className="mt-3 h-4 w-full
                            rounded bg-slate-700" />

            <div className="mt-5 h-10
                            rounded bg-slate-700" />

        </div>
    );
}