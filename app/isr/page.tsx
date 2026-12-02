export const revalidate = 15;

export default function ISRPage() {
    const time = new Date().toISOString();

    return (
        <div>
            <h1>Incremental Static Regeneration</h1>

            <p>Generated Time: {time}</p>

            <p>Revalidation interval: 15 seconds</p>
        </div>
    );
}