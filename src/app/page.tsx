import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">show your work</h1>
      <p className="text-sm text-muted mb-4">
        an open source hub for craft &amp; creative arts
      </p>

      <hr />

      <p className="mb-4 leading-relaxed">
        <strong>show your work</strong> is a platform for makers, artists, and
        craftspeople to document their creative process, track projects with
        boards, and discover work from others — federated via{" "}
        <a
          href="https://www.w3.org/TR/activitypub/"
          target="_blank"
          rel="noopener noreferrer"
        >
          ActivityPub
        </a>
        .
      </p>

      <p className="mb-4 leading-relaxed">
        Think of it as a workshop notebook meets project tracker — a place to
        pin inspiration, log progress, share finished pieces, and find kindred
        makers across the fediverse.
      </p>

      <hr />

      <h2 className="text-lg font-bold mb-2">what you can do here</h2>

      <ul className="list-disc pl-6 mb-4 text-sm leading-relaxed space-y-1">
        <li>
          <strong>Project boards</strong> — organize your work with boards for
          inspiration, in-progress, and completed pieces
        </li>
        <li>
          <strong>Progress posts</strong> — share updates, WIPs, and finished
          work to a chronological feed
        </li>
        <li>
          <strong>Tag-based discovery</strong> — find work by craft type
          (ceramics, woodworking, textiles, illustration...)
        </li>
        <li>
          <strong>Federated</strong> — follow creators on other ActivityPub
          instances (Mastodon, Pixelfed, etc.)
        </li>
      </ul>

      <hr />

      <div className="flex gap-4 mt-4">
        <Link href="/register" className="btn btn-primary no-underline">
          create an account
        </Link>
        <Link href="/feed" className="btn no-underline">
          browse the feed →
        </Link>
        <Link href="/explore" className="btn no-underline">
          explore by craft
        </Link>
      </div>

      <hr />

      <div className="text-xs text-muted mt-4">
        <p>
          This platform is{" "}
          <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer">
            open source
          </a>{" "}
          and built with open protocols. Your data belongs to you.
        </p>
      </div>
    </div>
  );
}
