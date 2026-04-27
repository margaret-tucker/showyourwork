import Link from "next/link";

interface BoardViewProps {
  boards: {
    id: string;
    title: string;
    position: number;
    cards: {
      id: string;
      title?: string | null;
      content?: string | null;
      cardType: string;
      imageUrl?: string | null;
      linkUrl?: string | null;
    }[];
  }[];
  projectSlug: string;
  username: string;
}

const cardTypeIcon: Record<string, string> = {
  NOTE: "✎",
  IMAGE: "🖼",
  REFERENCE: "↗",
  MILESTONE: "◆",
  INSPIRATION: "✦",
};

export default function BoardView({ boards, projectSlug, username }: BoardViewProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {boards
        .sort((a, b) => a.position - b.position)
        .map((board) => (
          <div
            key={board.id}
            className="border border-border bg-surface min-w-[260px] max-w-[300px] flex-shrink-0"
          >
            {/* Board header */}
            <div className="border-b border-border px-3 py-2 font-bold text-sm bg-tag-bg">
              {board.title}
              <span className="text-xs text-muted ml-2">
                ({board.cards.length})
              </span>
            </div>

            {/* Cards */}
            <div className="p-2 flex flex-col gap-2">
              {board.cards.length === 0 && (
                <p className="text-xs text-muted italic px-1">No cards yet</p>
              )}
              {board.cards.map((card) => (
                <div
                  key={card.id}
                  className="border border-border p-2 text-sm bg-background"
                >
                  <div className="flex items-center gap-1 text-xs text-muted mb-1">
                    <span>{cardTypeIcon[card.cardType] ?? "·"}</span>
                    <span>{card.cardType.toLowerCase()}</span>
                  </div>
                  {card.title && (
                    <p className="font-bold text-sm mb-1">{card.title}</p>
                  )}
                  {card.content && (
                    <p className="text-xs leading-relaxed whitespace-pre-wrap">
                      {card.content}
                    </p>
                  )}
                  {card.linkUrl && (
                    <Link
                      href={card.linkUrl}
                      className="text-xs block mt-1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {card.linkUrl}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}
