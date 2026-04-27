export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto py-4 text-center text-xs text-muted">
      <div className="mx-auto max-w-4xl px-4">
        <p>
          show your work — an open source platform for craft &amp; creative arts
        </p>
        <p className="mt-1">
          built with{" "}
          <a href="https://www.w3.org/TR/activitypub/" target="_blank" rel="noopener noreferrer">
            ActivityPub
          </a>
          {" · "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            source code
          </a>
        </p>
      </div>
    </footer>
  );
}
