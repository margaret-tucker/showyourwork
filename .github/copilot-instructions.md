# Show Your Work

An open source platform for craft and creative arts — "GitHub for creativity."

Built with [Next.js](https://nextjs.org), [Prisma](https://prisma.io), [PostgreSQL](https://postgresql.org), and the [ActivityPub](https://www.w3.org/TR/activitypub/) protocol.

## What is this?

**Show Your Work** is a federated platform where makers, artists, and craftspeople can:

- **Track projects** with kanban-style boards (Inspiration → In Progress → Completed)
- **Post updates** to a chronological feed — share WIPs, finished pieces, and process notes
- **Discover work** by craft type via tags (ceramics, woodworking, weaving, illustration...)
- **Federate** with the fediverse via ActivityPub (follow/be followed from Mastodon, Pixelfed, etc.)

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (credentials) |
| Styling | Tailwind CSS (retro early-web aesthetic) |
| Federation | ActivityPub + WebFinger |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (local or hosted)

### Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env .env.local
# Edit .env.local with your database URL

# Run database migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/[...nextauth]/ # NextAuth handler
│   │   ├── register/           # User registration
│   │   ├── feed/               # Public feed (cursor-paginated)
│   │   ├── posts/              # Post creation
│   │   └── projects/           # Project CRUD + cards
│   ├── .well-known/webfinger/  # ActivityPub WebFinger
│   ├── feed/                   # Feed page
│   ├── explore/                # Browse by craft type
│   ├── login/                  # Login page
│   ├── register/               # Registration page
│   ├── projects/               # User's project dashboard
│   └── u/[username]/           # Public user profile
│       └── [slug]/             # Project detail + board view
├── components/
│   ├── Header.tsx              # Site navigation
│   ├── Footer.tsx              # Site footer
│   ├── PostCard.tsx            # Feed post display
│   ├── ProjectCard.tsx         # Project summary card
│   └── BoardView.tsx           # Kanban board display
├── lib/
│   ├── prisma.ts               # Prisma client singleton
│   ├── auth.ts                 # NextAuth configuration
│   └── activitypub.ts          # AP protocol helpers
└── generated/prisma/           # Generated Prisma client
prisma/
└── schema.prisma               # Database schema
```

## Data Model

- **User** — accounts with profiles, AP federation keys
- **Project** — creative workspaces with boards and tags
- **Board** — columns within a project (Inspiration, In Progress, Completed)
- **Card** — items on boards (notes, images, references, milestones, inspiration)
- **Post** — feed updates optionally linked to projects
- **Tag** — craft/medium/technique/style taxonomy for discovery
- **Follow / Like / Comment / Bookmark** — social interactions
- **Notification** — in-app notifications

## Design Philosophy

- **Retro early-web aesthetic** — serif fonts, underlined links, visible borders, muted earth tones
- **Open source first** — ActivityPub federation, open protocols, your data belongs to you
- **Craft-focused** — project boards as the core unit, not just a timeline
- **Perfectly imperfect** — embracing the handmade feel of early web

## License

MIT
