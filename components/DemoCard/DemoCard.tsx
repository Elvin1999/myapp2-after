import styles from "./DemoCard.module.css";

export default function DemoCard() {
    return (
        <article className={styles.card}>
            <h2 className={styles.title}>
                MacBook Pro
            </h2>

            <p className={styles.description}>
                Powerful laptop for developers.
            </p>

            <p className={styles.price}>
                $1,999
            </p>
        </article>
    );
}