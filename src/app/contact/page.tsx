import Link from 'next/link';

export default function Contact() {
    return (
        <main>

            <header>
                <Link href="/">
                    Back
                </Link>
            </header>


            <section>
                <h1>Free Case Review</h1>

                <p>
                    Tell us what happened and we’ll guide you on the best next step.
                </p>


                {/* Fake form — routes to thanks */}
                <form action="/thanks">

                    <div>
                        <label>Name</label>
                        <input name="name" required />
                    </div>

                    <div>
                        <label>Phone</label>
                        <input name="phone" inputMode="tel" required />
                    </div>

                    <div>
                        <label>What happened?</label>
                        <textarea name="details" required />
                    </div>

                    <button type="submit">
                        Submit
                    </button>

                </form>


                <div>
                    <p>Prefer to call?</p>

                    <a href="tel:+18005551234">
                        Call now
                    </a>
                </div>

            </section>

        </main>
    );
}
