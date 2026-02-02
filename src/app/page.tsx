import Link from 'next/link';

export default function Home() {
  return (
    <main>

      <header>
        <div>
          <div>
            <strong>Hawthorne Injury Law</strong>
            <p>Free consultations</p>
          </div>

          <a href="tel:+18005551234">
            Call Now
          </a>
        </div>
      </header>


      <section>
        <p>No fee unless we win</p>

        <h1>
          Injured in an accident?
          Get legal help today.
        </h1>

        <p>
          We deal with insurance and paperwork so you can focus on recovery.
        </p>

        <div>
          <Link href="/contact">
            Get a Free Case Review
          </Link>

          <a href="tel:+18005551234">
            Call 24/7
          </a>
        </div>
      </section>


      <section>
        <h2>Why clients choose us</h2>

        <ul>
          <li>500+ cases handled</li>
          <li>No upfront fees</li>
          <li>Fast response times</li>
          <li>Direct attorney access</li>
        </ul>
      </section>


      <section>
        <h2>What we handle</h2>

        <ul>
          <li>Car accidents</li>
          <li>Truck accidents</li>
          <li>Slip & fall injuries</li>
          <li>Workplace injuries</li>
          <li>Wrongful death</li>
        </ul>
      </section>


      <section>
        <h2>How it works</h2>

        <ol>
          <li>Tell us what happened</li>
          <li>We review your case</li>
          <li>We handle the rest</li>
        </ol>
      </section>


      <section>
        <h2>Start your free case review</h2>

        <Link href="/contact">
          Contact Us
        </Link>
      </section>


      <footer>
        <p>Hawthorne Injury Law</p>

        <p>
          This is a demonstration site for mobile conversion strategy.
        </p>
      </footer>

    </main>
  );
}
