import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <h1>Millwater Games</h1>
      <p className="meta">Games for Android</p>

      <h2>Our games</h2>

      <div className="card game">
        <img src="/thalassa/logo-256.png" alt="Thalassa's icon: a marble column by the sea under the moon" />
        <div>
          <h3><a href="/thalassa">Thalassa</a></h3>
          <p>An atmospheric strategy game of the ancient Aegean, played on a globe you can hold.</p>
          <p className="muted">In development for Android phones and tablets · <a href="/thalassa/privacy">Privacy policy</a></p>
        </div>
      </div>

      <div className="card game">
        <img src="/star-tap/icon-512.png" alt="Star Tap's icon: a golden star in a blue ring among the stars" />
        <div>
          <h3><a href="/star-tap">Star Tap</a></h3>
          <p>A one-thumb arcade game about timing, for Android.</p>
          <p className="muted">In testing on Google Play · <a href="/star-tap/privacy">Privacy policy</a></p>
        </div>
      </div>

      <div className="card game">
        <img src="/climb-bros/logo-256.png" alt="Climb Bros' icon: a green goat peeking over the top of a brick tower" />
        <div>
          <h3><a href="/climb-bros">Climb Bros</a></h3>
          <p>A cartoon climbing game for one to four friends: a new tower every run.</p>
          <p className="muted">In development for Android phones and iPhone · <a href="/climb-bros/privacy">Privacy policy</a></p>
        </div>
      </div>

      <div className="card game">
        <img src="/block-puzzle/icon-512.png" alt="Falling Block Match Puzzle's icon: four glossy tiles, a heart, an A, a Z and a star, on a night sky" />
        <div>
          <h3><a href="/block-puzzle">Falling Block Match Puzzle</a></h3>
          <p>Three falling block puzzles in one: color floods, words and number sums.</p>
          <p className="muted">Coming to Google Play · <a href="/block-puzzle/privacy">Privacy policy</a></p>
        </div>
      </div>

      <div className="card game">
        <img src="/priced-out/icon-512.png" alt="Priced Out's icon: a green brick house with a red up arrow beside its roof" />
        <div>
          <h3><a href="/priced-out">Priced Out</a></h3>
          <p>An idle game about never affording a house.</p>
          <p className="muted">Coming to Google Play · <a href="/priced-out/privacy">Privacy policy</a></p>
        </div>
      </div>

      <h2>Contact</h2>
      <p>
        Bug reports, questions and complaints about any of our games:{" "}
        <a href="mailto:millwatergames@gmail.com">millwatergames@gmail.com</a>.
      </p>

      <footer>© 2026 Millwater Games</footer>
    </main>
  );
}
