import Link from 'next/link';

export default function Thanks() {
    return (
        <main>

            <section>
                <h1>Request received.</h1>

                <p>
                    In a real firm, someone would contact you shortly.
                </p>

                <Link href="/">
                    Return Home
                </Link>

                <br />

                <a href="tel:+18005551234">
                    Or Call Now
                </a>
            </section>

        </main>
    );
}
