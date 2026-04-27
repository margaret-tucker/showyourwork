import Link from "next/link";

const CRAFT_CATEGORIES = [
  {
    name: "Fiber & Textile",
    crafts: ["weaving", "knitting", "crochet", "embroidery", "quilting", "dyeing", "sewing"],
  },
  {
    name: "Wood & Metal",
    crafts: ["woodworking", "carpentry", "blacksmithing", "jewelry", "metalwork"],
  },
  {
    name: "Clay & Glass",
    crafts: ["ceramics", "pottery", "glassblowing", "mosaic", "tile"],
  },
  {
    name: "Paper & Print",
    crafts: ["bookbinding", "printmaking", "letterpress", "papermaking", "calligraphy"],
  },
  {
    name: "Visual Arts",
    crafts: ["illustration", "painting", "drawing", "watercolor", "digital art", "collage"],
  },
  {
    name: "Other Crafts",
    crafts: ["leatherwork", "candle-making", "soap-making", "basket-weaving", "floral"],
  },
];

export default function ExplorePage() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-1">explore</h1>
      <p className="text-sm text-muted mb-2">
        browse projects and posts by craft type
      </p>

      <hr />

      {CRAFT_CATEGORIES.map((category) => (
        <div key={category.name} className="mb-4">
          <h2 className="text-base font-bold mb-2">{category.name}</h2>
          <div className="flex flex-wrap gap-2">
            {category.crafts.map((craft) => (
              <Link
                key={craft}
                href={`/feed?tag=${craft}`}
                className="tag no-underline"
              >
                {craft}
              </Link>
            ))}
          </div>
        </div>
      ))}

      <hr />

      <p className="text-xs text-muted">
        Don&apos;t see your craft?{" "}
        <Link href="/projects">Create a project</Link> and add your own tags.
      </p>
    </div>
  );
}
