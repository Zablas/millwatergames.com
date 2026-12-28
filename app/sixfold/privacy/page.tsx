import type { Metadata } from "next";

// Whenever what Sixfold stores, sends or asks for changes, update this page and its date.
export const metadata: Metadata = {
  title: "Sixfold \u2014 Privacy Policy",
  description: "What information Sixfold handles, who else receives it, and what you can do about it.",
  alternates: { canonical: "/sixfold/privacy" },
};

export default function SixfoldPrivacy() {
  return (
    <main>
      <h1>Privacy Policy &mdash; Sixfold</h1>
      <p className="meta">Last updated: 28 December 2026</p>

      <p className="lead">
        Sixfold is a mobile puzzle game published by Millwater Games. This policy explains
        what information the game handles, who else receives it, and what you can do about it.
      </p>

      <h2>The short version</h2>
      <p>
        Sixfold keeps your progress and settings on your device. It has no account of its
        own, and we do not run our own servers for it. We do not sell your data.
      </p>
      <p>
        The game includes services from Google: advertising, leaderboards and achievements,
        and purchases. Those services handle data under Google&apos;s own privacy policy, as
        described below.
      </p>

      <h2>What the game stores on your device</h2>
      <p>
        The game&apos;s save files hold your progress, trophies, tasks, streaks, chosen looks
        and settings. They contain no name, email address, phone number, location or
        contacts. Uninstalling the game deletes them.
      </p>

      <h2>Google services used in the game</h2>
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>What it handles</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Google AdMob</strong></td>
            <td>IP address, advertising ID, device and app information, how you interact with
              ads, and diagnostic data.</td>
            <td>To show and measure ads and to prevent fraud.</td>
          </tr>
          <tr>
            <td><strong>Google Play Games</strong></td>
            <td>Your Play Games profile, trophies, best board score, achievements, day streak
              and tile style, and whether you own the supporter pack.</td>
            <td>To show leaderboards and record achievements, if you use Play Games.</td>
          </tr>
          <tr>
            <td><strong>Google Play purchases</strong></td>
            <td>Your purchases. Google handles the payment; the game only learns which items
              you own.</td>
            <td>To sell and restore optional purchases, where the game offers them.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Google&apos;s handling of the data is governed by the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. For
        advertising specifically, see{" "}
        <a href="https://support.google.com/admob/answer/6128543">how Google uses data from apps that use its services</a>.
      </p>

      <h2>Leaderboards</h2>
      <p>
        If you use Google Play Games, your profile name and scores, with your day streak,
        tile style and supporter mark, can be visible to other players, depending on your
        Play Games settings. Google Play Games may sign you in by itself when you open the
        game, if you already use it on your device.
      </p>

      <h2>Advertising and your consent</h2>
      <p>
        The game shows an occasional full-screen ad between boards, and videos you can choose
        to watch for a reward.
      </p>
      <p>
        Where the law requires it, the game asks for your choice with Google&apos;s consent form
        before any ad is requested. If you do not consent, you may still see ads that are not
        personalised.
      </p>
      <p>
        <strong>You can change your choice later</strong> in the game under{" "}
        <em>Settings &rarr; Privacy &amp; Play Games &rarr; Privacy choices</em>. You can also
        reset or delete your advertising ID in your device&apos;s settings.
      </p>

      <h2>Analytics</h2>
      <p>
        The game contains no analytics or crash reporting software beyond what is part of the
        Google services listed above.
      </p>

      <h2>Children</h2>
      <p>
        Sixfold is for players aged 13 and over. It is not directed at children under 13, and
        we do not knowingly collect information from them. If you believe a child has provided
        information through this game, please contact us.
      </p>

      <h2>Keeping and deleting your data</h2>
      <ul>
        <li><strong>On your device:</strong> uninstall the game, or clear its storage in your device&apos;s app settings.</li>
        <li><strong>In Google Play Games:</strong> manage or delete your Play Games data in your Google account or at{" "}
          <a href="https://play.google.com/games">play.google.com/games</a>.</li>
        <li><strong>Advertising:</strong> manage what Google holds at{" "}
          <a href="https://myadcenter.google.com">myadcenter.google.com</a>.</li>
        <li><strong>Purchases:</strong> your purchase history is held by Google Play and managed through your Google account.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        If you are in the European Economic Area or the United Kingdom, the GDPR gives you
        rights over your personal data, including access, correction, erasure, restriction,
        portability and objection, and the right to withdraw consent at any time. Because the
        data described above is held by Google and not on servers of ours, use the links above
        to exercise them, or contact us and we will help. You also have the right to complain
        to your national data protection authority.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, the updated version will be posted at this address with a new
        date at the top.
      </p>

      <h2>Contact</h2>
      <p>
        Millwater Games<br />
        <a href="mailto:millwatergames@gmail.com">millwatergames@gmail.com</a>
      </p>

      <footer>
        <a href="/">Millwater Games</a>
      </footer>
    </main>
  );
}
