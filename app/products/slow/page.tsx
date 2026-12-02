import { connection } from "next/server";

export default async function SlowPage() {
    await connection();

    await new Promise(resolve =>
        setTimeout(resolve, 4000)
    );

    return <h1>Products Loaded Successfully</h1>;
}