import { connection } from "next/server";

export default async function SSRPage() {
    await connection();

    const time = new Date().toISOString();

    return (
        <div>
            <h1>Server-Side Rendering</h1>
            <p>Server Time: {time}</p>
        </div>
    );
}