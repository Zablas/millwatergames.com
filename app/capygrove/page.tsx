import type { Metadata } from "next";

const googlePlay = "https://play.google.com/store/apps/details?id=com.millwatergames.capygrove";
const appStore = "https://apps.apple.com/app/id6829492871";

const title = "CapyGrove: Logic Puzzles";
const description = "Use the clues to give every capybara a buddy in this cozy logic puzzle game!";
const graphic = {
  url: "https://millwatergames.com/capygrove/feature-graphic.png",
  width: 1024,
  height: 500,
  alt: "Capybaras resting by small ponds on a meadow grid, with number clues along its edges",
};

// The one link the game shares: https://millwatergames.com/capygrove. A phone goes on to its own
// store, and anything else stays here with both links. Chat apps read the preview tags below and
// run no script, so the tags have to be in the exported HTML.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/capygrove" },
  openGraph: {
    type: "website",
    siteName: "Millwater Games",
    url: "https://millwatergames.com/capygrove",
    title,
    description,
    images: [graphic],
  },
  twitter: { card: "summary_large_image", title, description, images: [graphic] },
};

// Runs while the HTML loads, before the page is drawn. An iPad calls itself a Mac, but no Mac has
// a touch screen. replace() keeps this page out of the history, so Back doesn't bounce to the store.
const toOwnStore = `(function () {
  var agent = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) {
    location.replace(${JSON.stringify(appStore)});
  } else if (/Android/.test(agent)) {
    location.replace(${JSON.stringify(googlePlay)});
  }
})();`;

export default function CapyGroveHome() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: toOwnStore }} />

      <img className="banner" src="/capygrove/feature-graphic.png" width={1024} height={500} alt={graphic.alt} />

      <h1>CapyGrove</h1>
      <p className="tagline">by Millwater Games</p>

      <p className="lead">{description}</p>

      <p className="stores">
        <a className="button" href={googlePlay}>Google Play</a>
        <a className="button" href={appStore}>App Store</a>
      </p>

      <h2>How it plays</h2>
      <p>
        The numbers around the grid tell you how many capybaras sit in each row and
        column. Each capybara needs a pond on at least one side and exactly one buddy
        next to it. Diagonals don't count.
      </p>
      <p>
        Don't guess! Every board has one solution you can reach by reasoning alone.
      </p>

      <footer>
        © 2026 <a href="/">Millwater Games</a> ·{" "}
        <a href="/capygrove/privacy">Privacy policy</a> ·{" "}
        <a href="mailto:millwatergames@gmail.com">millwatergames@gmail.com</a>
      </footer>
    </main>
  );
}
