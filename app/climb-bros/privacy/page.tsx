import type { Metadata } from "next";

// Climb Bros' privacy policy. Its URL is registered in Google Cloud (OAuth branding), and goes in
// Play Console and App Store Connect too (privacy policy; Data safety's delete-account URL is #delete).
// Whenever what the game stores, sends or asks for changes, update this page and its date.
export const metadata: Metadata = {
  title: "Climb Bros — Privacy Policy",
  description: "How Climb Bros captures, uses, shares and keeps information, and what you can do about it.",
  alternates: { canonical: "/climb-bros/privacy" },
};

export default function ClimbBrosPrivacy() {
  return (
    <main>
      <h1>Privacy Policy — Climb Bros</h1>
      <p className="meta">Last updated: 1 January 2027</p>

      <p className="lead">
        Climb Bros is a climbing game for one to four players on Android and iPhone, published by
        Millwater Games. This policy explains what information the game captures, how it is used, who
        it is shared with, how long it is kept, and what you can do about it. Where the game works
        differently on iPhone, this policy says so.
      </p>

      <h2>The short version</h2>
      <p>
        The game has no servers and no analytics of its own, shows no ads and sells nothing inside the
        game. Until you open <strong>Play online</strong> or an invite to a game, it sends nothing to us
        or to Epic Games; once you have, it stays signed in to Epic until you close the game, even while
        you play alone. On Android, Google Play Games starts with the game, and sends Google what is
        described below, most of it only if you are signed in to it. On iPhone, the game uses Apple's
        Game Center and iCloud instead, if you are signed in to them. Played with friends on the same
        network, the game also sends what it needs to their devices.
      </p>
      <p>
        When you open <strong>Play online</strong>, the game signs you in to Epic Online Services, run by
        Epic Games, which it also uses to find the other players and to connect to them. It does so with
        an anonymous ID that Epic creates for your device, or, on Android, if you choose{" "}
        <em>Sign in with Google</em>, with your Google account, so that you are the same player on any
        Android device. On iPhone it is always the anonymous ID. Epic, the players in your game and, if
        you sign in with it, Google then receive the information described below. We never sell it.
      </p>
      <p>
        In an online game you can <strong>talk</strong> to the other players: while you hold TALK, your
        voice goes live, through Epic, to the players in your game. On Android, once you have allowed
        the microphone, it can stay on for as long as you are in an online game, and your phone may show
        that it is in use, but what it picks up is sent only while you hold TALK. On iPhone the
        microphone is open only while you hold TALK. Nothing is recorded.
      </p>
      <p>
        If you use <strong>Google Play Games</strong> on Android, the achievements you earn, your climbs of
        today's tower and today's mountain, and your saved progress go to it, under your Play Games
        profile, so your progress can follow you to another phone. On iPhone, your achievements and those
        climbs go to <strong>Game Center</strong>, and your progress is saved in your own{" "}
        <strong>iCloud</strong>.
      </p>
      <p>
        With <strong>Quick join</strong> you can also play with people you don't know: they see your
        player name and hear you while you hold TALK, as friends do. You can mute, block and report
        other players. A report goes to us through Epic, and we may keep an account that breaks the{" "}
        <a href="/climb-bros/terms">terms for playing online</a> out of the games Quick join finds.
      </p>
      <p>
        <strong>Sharing</strong> the game, <strong>rating</strong> it and <strong>sending us feedback</strong> open
        another app on your phone, only when you ask for it. The game sends nothing itself: what goes
        out, you send.
      </p>

      <h2>How information is captured</h2>
      <p>
        Millwater Games has no servers. The only thing the game sends us is a report you make about
        another player, which reaches us through Epic. Information is captured in these ways:
      </p>
      <ul>
        <li><strong>What you type or choose:</strong> the player name you type to play with others; the pings and quick-chat phrases
          you send; when you host, what you climb (a new tower or mountain and its Ascension, or a
          saved run) and the code that lets friends join; the players you block and the players you
          report, with the reason you choose; and anything you write to us by email, your feedback
          included.</li>
        <li><strong>What you say:</strong> in an online game, your voice, picked up by your device's
          microphone, which the game asks your permission for the first time you hold TALK. On Android,
          once allowed, the microphone can stay on for as long as you are in an online game, but what it
          picks up is sent only while you hold TALK. On iPhone it is open only while you hold TALK.</li>
        <li><strong>What the game records as you play:</strong> your saved runs, your settings, the tips
          and the opening stories you have seen, what your player wears, your best climb of each day's
          tower and each day's mountain, the Ascensions you have unlocked, the achievements you have
          earned and how far you are towards the others, your rating reminder settings (below),
          the code of the last online game you were in and when you were last in it,
          that you have agreed to the terms for playing online, and a random number that this
          installation of the game keeps.</li>
        <li><strong>What other players report:</strong> other players can report you, choosing a reason,
          in the same way, or by writing to us.</li>
        <li><strong>What Google gives the game when you sign in</strong> (on Android)<strong>:</strong> with <em>Sign in with Google</em>,
          a sign-in token that identifies your Google account and includes your name, email address and a
          link to your profile picture.</li>
        <li><strong>What Google Play Games tells the game</strong> (on Android)<strong>:</strong> if you use Play Games on your device,
          whether you are signed in to it, and the progress the game saved there. The game asks Play
          Games for nothing else about you.</li>
        <li><strong>What Apple tells the game</strong> (on iPhone)<strong>:</strong> whether you are signed in to
          Game Center, the ID it gives you for our games, and which of this game's achievements you
          already have there; whether your iPhone is signed in to iCloud, with a token that stands for
          the account and doesn't say whose it is; and the progress the game saved in iCloud. The game
          doesn't receive your Apple Account's name or email address. It also checks play restrictions
          and, where applicable, asks Apple for an age range as described below.</li>
        <li><strong>What is gathered automatically from your device:</strong> by Epic Online Services,
          from when you open Play online until you close the game, your IP address, to connect you, and
          basic technical data about how its services work, such as error codes; and, on Android, by
          Google Play Games, analytics and diagnostics about how it works.</li>
      </ul>

      <h2>How information is used</h2>
      <ul>
        <li><strong>To play:</strong> your saved runs and settings let you go on where you left off; your
          player name and everything you do in the game let you play with other people; the number this
          installation keeps (online, your Climb Bros account ID at Epic) lets the others' games
          recognise you, so that you get your place and your things back if your game closes during a
          run; and the code of the last online game you were in lets you get back into it, for an hour
          after you were last in it.</li>
        <li><strong>To sign you in:</strong> if you sign in with Google, the sign-in token is passed to Epic Online Services,
          which checks it and signs you in to your Climb Bros account. The name in it is not used: your
          player name is the one you type.</li>
        <li><strong>To talk:</strong> while you hold TALK, your voice goes to the other players in your
          game, who hear it from where your player stands.</li>
        <li><strong>For achievements and the daily leaderboards:</strong> the achievements you earn are
          kept on your device and, with your times on today's tower and today's mountain, sent to
          Google Play Games (on Android) or Game Center (on iPhone) if you are signed in to it.</li>
        <li><strong>To keep your progress in the cloud:</strong> if you are signed in to Google Play
          Games (on Android) or iCloud (on iPhone), your achievements and how far you are towards the others, the Ascensions you have
          unlocked, your best climb of each day's tower and each day's mountain, the tips and the
          opening stories you have seen, your player name and your outfit are saved with your Play
          Games account or in your iCloud, so they follow you to another phone of the same kind. A run
          in progress stays on its device.</li>
        <li><strong>To keep two people's progress apart</strong> (on iPhone)<strong>:</strong> the game notes on your
          iPhone which Game Center player and which iCloud account its progress belongs to, and keeps a
          random mark beside the progress in iCloud, so that nothing is sent to somebody else's account
          unless you ask for it.</li>
        <li><strong>To keep online play civil:</strong> the players you block are kept on your device, so
          that you don't hear them, see them by their character instead of their name, and are not put
          in their games by Quick join, and so that your games turn them away. We read the reports
          players send, and may place a restriction on an account that breaks the terms for playing
          online, which keeps it out of the games Quick join finds. When you use Quick join, the game
          asks Epic whether your account has such a restriction.</li>
        <li><strong>Rating reminders:</strong> on Android the game keeps when and how often it asked
          for a rating, so it asks at most three times. It stops when you tell it to or tap the rating link.
          On iPhone the game never asks. It keeps only a local mark if you tap Rate the game in Settings,
          not whether you left a rating.</li>
        <li><strong>To read what you write to us,</strong> and to answer you.</li>
      </ul>
      <p>
        We never sell information, and information from Google sign-in is never used for advertising.
      </p>

      <h2>How information is shared</h2>
      <table>
        <thead>
          <tr><th>Who receives it</th><th>What</th><th>Why</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Epic Games</strong> (Epic Online Services, working for the game)</td>
            <td>From when you open Play online: the Google sign-in token if you sign in with Google, your
              Climb Bros account ID and player name, your game's details, the game sent between players,
              your voice while you hold TALK, your IP address, basic technical data about how its
              services work, and the reports you send (your account ID, the reported player's, the
              reason, and the game's code and version).</td>
            <td>To sign you in, to gather the players of a game, to connect your devices, directly or
              through Epic's relay servers, to carry the players' voices to each other, to keep the
              reports and any restriction on an account for us, and to find and fix problems in its
              services.</td>
          </tr>
          <tr>
            <td><strong>Google</strong> (on Android)</td>
            <td>Your sign-in, when you choose Sign in with Google. If you are signed in to Google Play
              Games, the achievements you earn, your times on today's tower and today's mountain, and
              your saved progress. Play Games also collects analytics and diagnostics of its own.</td>
            <td>To sign you in; to keep your achievements and your progress, and show the daily
              leaderboards; and for Google to keep Play Games stable and improve it.</td>
          </tr>
          <tr>
            <td><strong>Apple</strong> (on iPhone)</td>
            <td>If you are signed in to Game Center, the achievements you earn and your times on today's
              tower and today's mountain. If you are signed in to iCloud, your saved progress.</td>
            <td>To keep your achievements and your progress, and show the daily leaderboards.</td>
          </tr>
          <tr>
            <td><strong>The other players in your game</strong> (with Quick join, people you may not know)</td>
            <td>Your player name, the number that identifies you to their games, everything you do in the
              game, your voice while you hold TALK, the run itself when you host it, and, when your devices
              connect directly, your IP address.</td>
            <td>To play together.</td>
          </tr>
          <tr>
            <td><strong>Other Google Play Games players</strong></td>
            <td>With Google Play Games, your Play Games profile name and picture and your times, on the
              leaderboards of today's tower and today's mountain.</td>
            <td>To compare climbs. Play Games' own settings decide who sees your profile.</td>
          </tr>
          <tr>
            <td><strong>Other Game Center players</strong></td>
            <td>With Game Center, your Game Center nickname and picture and your times, on the
              leaderboards of today's tower and today's mountain, and the achievements you have earned.</td>
            <td>To compare climbs. Game Center's own settings decide who sees your profile.</td>
          </tr>
        </tbody>
      </table>
      <p>
        No one else receives it from the game. When you share the game, rate it or write to us, another
        app takes over: see <a href="#sharing">Sharing, rating and feedback</a>. Epic's, Google's and Apple's
        handling of what they receive is governed by their own privacy policies, linked in the sections
        below.
      </p>

      <h2>How long information is kept</h2>
      <table>
        <thead>
          <tr><th>Information</th><th>Where</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Your saved runs, settings, player name, the tips and the opening stories you have seen,
              what your player wears, your best climb of each day's tower and each day's mountain, the
              Ascensions you have unlocked, your rating reminder settings, the number
              this installation keeps and, from version 1.1.1, the one your online account's runs are
              saved under</td>
            <td>Your device</td>
            <td>Until you delete them, clear the game's storage or uninstall it. For each name you play
              under, and for your online account, one run of the tower and one of the mountain are saved
              at a time; each is forgotten when it is won, lost or given up for a new one. From version
              1.1.1, if your online account on this device changes, the runs saved with it go along to the
              new one. A run saved under a name or an account you no longer use can stay until you clear
              the game's storage or uninstall it.</td>
          </tr>
          <tr>
            <td>The achievements you have earned and how far you are towards the others; on iPhone, also
              which Game Center player and iCloud account they belong to</td>
            <td>Your device</td>
            <td>Until you clear the game's storage or uninstall it. The copy in the cloud stays: see
              below.</td>
          </tr>
          <tr>
            <td>Your voice</td>
            <td>Not kept</td>
            <td>It goes live to the other players while you hold TALK; the game, Epic and we record
              nothing.</td>
          </tr>
          <tr>
            <td>The players you block (their Climb Bros account IDs and the names they had), and that
              you have agreed to the terms for playing online</td>
            <td>Your device</td>
            <td>Until you unblock them (the game's settings unblock everyone), clear the game's storage
              or uninstall it.</td>
          </tr>
          <tr>
            <td>Reports sent about players, and any restriction we place on an account</td>
            <td>Epic, for us</td>
            <td>As long as we need them to keep online play civil, at the most until the account is
              deleted. A restriction lasts until it ends or we lift it.</td>
          </tr>
          <tr>
            <td>The code of the last online game you were in, and when you were last in it</td>
            <td>Your device</td>
            <td>An hour after you were last in that game (the game forgets it then, at the latest the
              next time its menu opens), or until you join another online game.</td>
          </tr>
          <tr>
            <td>The Google sign-in token</td>
            <td>Not kept</td>
            <td>The game holds it only while it signs you in, and never stores it.</td>
          </tr>
          <tr>
            <td>Your Climb Bros account at Epic: its account ID, its links to your device's anonymous ID
              and, if you signed in with Google, to your Google account, and the player name it was last
              signed in with</td>
            <td>Epic</td>
            <td>Its links: until you use <em>Forget this account</em>. The account itself: until you ask us
              to delete it, or we delete it because it keeps breaking the terms for playing online.</td>
          </tr>
          <tr>
            <td>The anonymous ID that Epic made for your device and, if you signed in with Google, the
              note that you did</td>
            <td>Your device</td>
            <td>Until you use <em>Forget this account</em> (the game then makes a new ID), clear the game's
              storage or uninstall it. On iPhone, until you use <em>Forget this account</em> or{" "}
              <em>Delete this account</em>: the iPhone keeps the ID when the game is deleted, and the game
              finds it again if you install it again.</td>
          </tr>
          <tr>
            <td>Your IP address and the basic technical data that Epic gathers, and the analytics and
              diagnostics that Play Games collects</td>
            <td>Epic; Google</td>
            <td>As their own privacy policies say, linked in the sections below.</td>
          </tr>
          <tr>
            <td>Your achievements, times on today's tower and today's mountain, and saved progress in
              Google Play Games</td>
            <td>Google, under your Play Games profile</td>
            <td>Until you delete your Play Games profile. The daily leaderboards start afresh each day;
              their weekly and all-time views keep your best.</td>
          </tr>
          <tr>
            <td>Your achievements and times on today's tower and today's mountain in Game Center</td>
            <td>Apple, under your Game Center profile</td>
            <td>As Apple keeps your Game Center data, under its privacy policy. The daily leaderboards
              start afresh each day.</td>
          </tr>
          <tr>
            <td>Your saved progress in iCloud</td>
            <td>Apple, in your own iCloud account</td>
            <td>For as long as it is in your iCloud. It stays when you delete the game, and comes back if
              you install it again.</td>
          </tr>
          <tr>
            <td>A game's details</td>
            <td>Epic</td>
            <td>While the game is open to join; Epic removes them when it closes.</td>
          </tr>
          <tr>
            <td>The game sent between players</td>
            <td>Passed on as you play</td>
            <td>Not kept by us; the run is kept only in each player's saved run.</td>
          </tr>
          <tr>
            <td>Emails you send us, feedback and reports about players included</td>
            <td>Our mailbox</td>
            <td>As long as we need them to answer you or to act on a report. An email asking us to delete
              your account is kept for a year, as the record that we did, and then deleted.</td>
          </tr>
        </tbody>
      </table>
      <p>
        How to delete what can be deleted is under <a href="#delete">Keeping and deleting your data</a>.
      </p>

      <h2>How information is protected</h2>
      <p>
        What your device sends to Epic, to Google, to Apple and to the other players of an online game is encrypted
        on its way. A game on the same network is not: what it sends goes straight between your devices,
        so play it on a network you trust. What the game keeps on your device is in its own storage,
        which other apps can't read.
      </p>
      <p>
        The sections that follow give the details, service by service.
      </p>

      <h2>What the game stores on your device</h2>
      <p>
        Your saved runs, one of the tower and one of the mountain for each name you play under and for
        your online account: what you climb, how far the team got, your things and coins, the time on
        the clock, and the player name and number of each player in it, so that any of you can host it
        again.
        Your settings: graphics, controls and the layout of the buttons, look speed, aim help,
        haptics, how loud the game is, subtitles, larger text, less flicker and movement,
        colour-blind-friendly colours, first-time tips, voice chat, and whether the game asks before it
        closes. Also the players you block, that you have agreed to the terms for playing online, the
        player name you typed, the code of the last online game you were in (to get back into it within
        an hour if your game closes), the tips and the opening stories you have seen, what your player
        wears, your best climb of each day's tower and each day's mountain, the Ascensions you have
        unlocked, the achievements you have earned and how far you are towards the others (enemies
        beaten, metres climbed, coins collected and the like), your rating reminder settings,
        a random number that identifies this
        installation of the game to the others' games, and, from version 1.1.1, the number your online
        account's runs are saved under, so that the game finds them before you are online and after that
        account changes.
      </p>
      <p>
        Once you have opened Play online, your device also keeps the anonymous ID that Epic made for it,
        which signs you in again, and, if you signed in with Google, a note that you did (not with which
        account), until you use <em>Forget this account</em>, clear the game's storage or uninstall it.
      </p>
      <p>
        On iPhone the game also keeps the ID that Game Center gives you for our games, a token that stands
        for your iCloud account and the mark it left in that iCloud, to know whose progress is on the
        iPhone.
      </p>
      <p>
        None of this contains your email address, phone number, location, contacts or photos.
        Uninstalling the game deletes it, with two exceptions on iPhone: the progress saved in your
        iCloud, and the anonymous ID that Epic made, which the iPhone keeps until you use{" "}
        <em>Forget this account</em> or <em>Delete this account</em>.
      </p>

      <h2>Signing in with Google</h2>
      <p>
        Signing in with Google is on Android only, and it is your choice: online play works without it. When you sign in, Google
        gives the game a sign-in token. It identifies your Google account and includes your name, email
        address and a link to your profile picture. The game uses it for one thing only: it passes
        the token to Epic Online Services, which checks it and signs you in to your Climb Bros account
        there, the same account on any Android device. It does not use your name: your player name is the one
        you type.
      </p>
      <p>
        The game does not store the token, your name, your email address or your picture.
      </p>
      <p>
        Climb Bros' use and transfer of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements. It is never used for advertising
        and never shared except with Epic, as described here, to sign you in.
      </p>
      <p>
        Without Google, and always on iPhone, the game signs in with an anonymous ID that Epic creates for
        your device. No Apple sign-in is involved: the game receives no name or email address from Apple.
      </p>

      <h2>Epic Online Services</h2>
      <table>
        <thead>
          <tr><th>Service</th><th>What it handles</th><th>Why</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Accounts</td>
            <td>A Climb Bros account ID at Epic, linked to your device's anonymous ID and, if you signed in with Google, to your Google account, and the name it was last signed in with.</td>
            <td>To recognise you, so that you get your place back when you come back to a run.</td>
          </tr>
          <tr>
            <td>Lobbies</td>
            <td>The game's code, its players and their player names, who hosts, the game's version,
              whether it climbs the tower or the mountain, and, for a game started with Quick join,
              that it is public and whether its climb has begun. Epic keeps these while the game is open
              to join.</td>
            <td>To gather the players of a game, to let friends join by its code, and to let Quick join
              find public games.</td>
          </tr>
          <tr>
            <td>Connections</td>
            <td>Everything the game sends between players as you play, the run itself when you join or
              come back, timing messages, and your device's IP address.</td>
            <td>To play. The devices connect directly when they can, or through Epic's relay servers
              when they cannot.</td>
          </tr>
          <tr>
            <td>Voice</td>
            <td>Your voice while you hold TALK in an online game, and the other players' voices to you.</td>
            <td>So that the players in a game can talk. Epic carries it live through its voice servers; it
              is not recorded.</td>
          </tr>
          <tr>
            <td>Player reports</td>
            <td>A report you send: your account ID, the reported player's, the reason you chose, and the
              game's code and version.</td>
            <td>So that we can read it and act on it.</td>
          </tr>
          <tr>
            <td>Sanctions</td>
            <td>A restriction we place on an account that broke the terms for playing online.</td>
            <td>To keep that account out of the games Quick join finds; the game asks about yours when
              you use Quick join.</td>
          </tr>
        </tbody>
      </table>
      <p>
        While you are signed in to it, Epic also gathers basic technical data about how its services
        work, such as error codes, to find and fix problems. Epic's handling of this information is
        governed by the{" "}
        <a href="https://www.epicgames.com/site/en-US/privacypolicy">Epic Games Privacy Policy</a>.
      </p>

      <h2>Google Play Games</h2>
      <p>
        If you use Google Play Games on your Android device, it signs you in by itself as the game starts (or
        when you ask it to, from the game's Achievements or Leaderboards page). The game then sends Play
        Games the achievements you earn, your progress (above) and, when you reach the top of today's
        tower or today's mountain, your time. Play Games shows the achievements under your Play Games
        profile, and your times on the leaderboards of today's tower and today's mountain, where other
        Play Games players see your profile name, picture and time. The game asks Play Games for nothing
        about you except whether you are signed in, and for the progress it saved for you.
      </p>
      <p>
        Google's Play Games software is part of the game on Android and starts with it. By itself it also collects
        analytics and diagnostics, which Google uses to keep it stable and to improve it.
      </p>
      <p>
        Google's handling of this information is governed by the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. Who sees your Play
        Games profile, and deleting it, are in the Play Games app's settings.
      </p>

      <h2>Age range and play settings on iPhone</h2>
      <p>
        At startup the game checks whether Apple's regional age features apply. Where they do, it
        asks Apple for an age range, not a birth date. The game uses the answer on your iPhone to
        decide which play options to offer. It does not save the range or send it to us, Epic or
        other players. If the range is under 13 or the check cannot be completed, the game does
        not start online play with Epic. You can still climb solo.
      </p>
      <p>
        The game also checks Apple's multiplayer and communication restrictions. A multiplayer
        restriction turns off both online and local network games. If only communication is
        restricted, you can play without voice, messages or pings. The same chat limits apply
        on your local network if you are under 13 or the age check could not be completed.
        When chat is off for these reasons, the game uses a random climber name instead of your
        chosen name. It keeps the number for that name in your local settings so you can rejoin.
      </p>

      <h2 id="apple">Game Center and iCloud</h2>
      <p>
        On iPhone the game uses Apple's <strong>Game Center</strong> instead of Google Play Games. If you are
        signed in to Game Center in your iPhone's settings, it signs you in as the game starts; if you
        are not, Apple may ask you to. The game then sends Game Center the achievements you earn and,
        when you reach the top of today's tower or today's mountain, your time. Game Center shows them
        under your Game Center profile, and your times on the leaderboards of today's tower and today's
        mountain, where other players see your nickname, picture and time.
      </p>
      <p>
        Your progress is saved in your own <strong>iCloud</strong>, if your iPhone is signed in to it: your
        achievements and how far you are towards the others, the Ascensions you have unlocked, your best
        climb of each day's tower and each day's mountain, the tips and the opening stories you have
        seen, your player name and your outfit. It follows you to another iPhone with the same Apple
        Account. We can't see it. A run in progress stays on its iPhone.
      </p>
      <p>
        Apple's handling of this information is governed by the{" "}
        <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>. Who sees your Game Center
        profile is in your iPhone's Game Center settings.
      </p>

      <h2 id="sharing">Sharing, rating and feedback</h2>
      <p>
        Except for <strong>INVITE A FRIEND</strong>, the game has what this section describes from
        version 1.1.1.
      </p>
      <p>
        <strong>Share the game</strong>, in the game's Settings, opens your device's share sheet with a
        short text and the game's address on Google Play or, on iPhone, the App Store. <strong>INVITE A FRIEND</strong>, in an online
        game, opens it with a link that holds that game's code. You choose where they go; the game
        sends nothing by itself.
      </p>
      <p>
        <strong>Rate the game</strong> in Settings opens the game's page on Google Play or, on iPhone,
        the App Store. On Android only, a card in the menu may also offer that link after a good climb
        (three times at most). The game sends nothing; a rating or review you leave there is handled by Google
        or Apple under its own policies, and the game never learns whether you left one.
      </p>
      <p>
        <strong>Send feedback</strong>, in the game's Settings, opens an email to us in your own mail
        app. It already holds the game's version, your phone's system version and its model, so we can
        tell what you were playing on; you see all of it and choose whether to send it. If you do, we
        receive your email address and what you wrote, and use them only to read your feedback and
        reply. <strong>Delete this account</strong>, on the game's page Your account, opens an email in
        the same way, with your account's ID in it (on iPhone, once it has taken the account off your
        iPhone). We use it only to delete the account and to tell you
        so, and keep it for a year as the record that we did.
      </p>

      <h2>What other players see</h2>
      <p>
        The players in a game with you see your player name and everything that happens in the game:
        where you are and what you do, your things and coins, and the pings and chat phrases you send,
        and hear your voice while you hold TALK.
        Their games also receive the number that identifies you (online, your Climb Bros account ID at
        Epic), so that you get your place back if your game closes. When your devices connect directly,
        online or on the same network, theirs also receive your IP address, as in any game played peer
        to peer.
      </p>
      <p>
        A game hosted with a code is found by its code alone. A game started with Quick join is also
        found by other players' Quick join, with how many players it has, until its climb begins.
      </p>

      <h2>Permissions</h2>
      <p>
        On Android, Climb Bros requests internet and network-state access (to play together), vibration for haptic
        feedback (which you can turn off in the pause menu), and the microphone and audio settings for
        voice chat. The microphone is asked for the first time you hold TALK in an online game. Once
        allowed, it can stay on for as long as you are in an online game, but what it picks up is sent
        only while you hold TALK. You can refuse it, or take the permission back in your phone's
        settings, and still hear the others; turning voice chat off in the pause menu stops both talking
        and hearing.
      </p>
      <p>
        On iPhone, the game asks for the microphone the first time you hold TALK in an online game, and
        opens it only while you hold TALK. It also asks for access to your local network before you play
        with others: it lets devices on the same network connect directly. You can refuse either, or
        change your answer in your iPhone's <em>Settings → Privacy &amp; Security</em>. Without the local
        network you can still play online, but not with <em>On this network</em>.
      </p>
      <p>
        On neither does the game request access to your location, camera, contacts, photos or files.
      </p>

      <h2>Children</h2>
      <p>
        Climb Bros is not directed at children. It is intended for players aged 13 and over, and we do
        not knowingly collect information from children under 13. If you believe a child has provided
        information through the game, please contact us and we will help you address it.
      </p>

      <h2 id="delete">Keeping and deleting your data</h2>
      <p>
        <strong>To delete your Climb Bros account</strong> and the data tied to it, open Play together,
        Play online and Your account in the game (from version 1.1.1), and press{" "}
        <strong>Delete this account</strong>. That opens an email to us in your own mail app, with your
        account's ID in it, which is how we find the account: send it. On iPhone the game first asks
        whether you are sure and takes the account off your iPhone at once, so nothing can sign in to it
        there again; the email is what has us delete the rest at Epic, and the game copies its words in
        case no draft opens. Or write to{" "}
        <a href="mailto:millwatergames@gmail.com?subject=Delete%20my%20Climb%20Bros%20account">millwatergames@gmail.com</a>{" "}
        yourself, with the subject “Delete my Climb Bros account” and that ID, which the same page of
        the game shows. We delete the account within one month and tell you when it is done.
      </p>
      <p>
        An earlier version of the game doesn't show the ID. Update the game first, or write to us without
        the ID and we will tell you how to find it.
      </p>
      <p>
        On Android, once you have sent us the ID, press <em>Forget this account</em> on every device you play on: you
        go on with a new account there; the old one can't be used online while it is being deleted. Until
        then, don't press it, and don't clear the game's storage or uninstall the game, because the ID is
        lost with them. If you no longer have it, but had signed in with Google and have not forgotten
        the account, signing in again in the game shows it. Otherwise write to us all the same; but your
        email address doesn't tell us which account is yours, and without the ID we may not be able to
        find it.
      </p>
      <p>
        <em>Forget this account</em>, on the same page (in an earlier version, on the page Play online),
        takes this device, and your Google account if you signed in with it, off the account at once, but doesn't delete it. What
        else you can delete, and what stays, is listed here:
      </p>
      <ul>
        <li><strong>On your device:</strong> uninstall the game, or, on Android, clear its storage in your device's app settings. On iPhone, press <em>Delete this account</em> or <em>Forget this account</em> first if you have played online: the anonymous ID that Epic made stays on the iPhone otherwise.</li>
        <li><strong>Your Climb Bros account at Epic:</strong> email us, as above, and we will have it deleted. <em>Forget this account</em> unlinks your Google account from your Climb Bros account ID and removes the device's anonymous ID; the game then makes a new anonymous ID and a new account, with your player name and no link to your Google account, so that you can go on playing online. If you signed in with Google, Google may ask you to choose that account first; if you close that window, nothing changes.</li>
        <li><strong>Online games:</strong> Epic removes a game's details when it closes.</li>
        <li><strong>The players you block:</strong> the game's settings unblock everyone.</li>
        <li><strong>Reports and restrictions:</strong> deleted with your account when we delete it at
          your request.</li>
        <li><strong>Your email asking for it:</strong> we keep it for a year, as the record that we
          deleted the account, and then delete it.</li>
        <li><strong>Google Play Games:</strong> your achievements, times and saved progress are part of
          your Play Games profile; delete it in the Play Games app's settings.</li>
        <li><strong>iCloud:</strong> your saved progress is in your own iCloud, where we can't reach it, and
          stays when you delete the game. If your iPhone lists Climb Bros among the apps in its iCloud
          settings, you can delete it there; for anything else Apple keeps for you, see{" "}
          <a href="https://privacy.apple.com">privacy.apple.com</a>.</li>
        <li><strong>Game Center:</strong> Apple keeps your achievements and times; its Data and Privacy page,{" "}
          <a href="https://privacy.apple.com">privacy.apple.com</a>, says what you can do with them.</li>
        <li><strong>Google:</strong> remove Climb Bros' access to your Google account at{" "}
          <a href="https://myaccount.google.com/connections">myaccount.google.com/connections</a>.</li>
        <li><strong>Other players' devices:</strong> a run you played together stays saved on the devices of the others who played it, with your player name and number in it, as part of their own game, until it ends. A player who blocked you keeps your Climb Bros account ID and the name you had until they unblock you.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        If you are in the European Economic Area or the United Kingdom, the GDPR gives you rights over
        your personal data, including access, correction, erasure, restriction, portability and
        objection. To use them, contact us. For what Google, Apple or Epic hold, you can also contact them
        directly. You have the right to complain to your national data protection authority.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, the updated version will be posted at this address with a new date at
        the top.
      </p>

      <h2>Contact</h2>
      <p>
        Millwater Games<br />
        <a href="mailto:millwatergames@gmail.com">millwatergames@gmail.com</a>
      </p>

      <footer>
        <a href="/climb-bros">Climb Bros</a> · <a href="/">Millwater Games</a>
      </footer>
    </main>
  );
}
