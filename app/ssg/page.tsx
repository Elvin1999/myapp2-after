export default function SSGPage() {
    const time = new Date().toISOString();

    return (
        <div>
            <h1>Static Site Generation</h1>
            <p>Build Time: {time}</p>
        </div>
    );
}