/**
 * ActivityPub protocol helpers for federation.
 * Implements the core AP vocabulary for Show Your Work objects.
 * See: https://www.w3.org/TR/activitypub/
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export interface APActor {
  "@context": string[];
  id: string;
  type: "Person";
  preferredUsername: string;
  name?: string;
  summary?: string;
  inbox: string;
  outbox: string;
  publicKey: {
    id: string;
    owner: string;
    publicKeyPem: string;
  };
}

export interface APObject {
  "@context": string | string[];
  id: string;
  type: string;
  attributedTo: string;
  content?: string;
  published?: string;
  to?: string[];
  cc?: string[];
}

export function buildActorProfile(user: {
  username: string;
  displayName?: string | null;
  bio?: string | null;
  publicKey?: string | null;
}): APActor {
  const actorUrl = `${BASE_URL}/users/${user.username}`;
  return {
    "@context": [
      "https://www.w3.org/ns/activitystreams",
      "https://w3id.org/security/v1",
    ],
    id: actorUrl,
    type: "Person",
    preferredUsername: user.username,
    name: user.displayName ?? undefined,
    summary: user.bio ?? undefined,
    inbox: `${actorUrl}/inbox`,
    outbox: `${actorUrl}/outbox`,
    publicKey: {
      id: `${actorUrl}#main-key`,
      owner: actorUrl,
      publicKeyPem: user.publicKey ?? "",
    },
  };
}

export function buildNoteObject(post: {
  id: string;
  content: string;
  createdAt: Date;
  user: { username: string };
}): APObject {
  return {
    "@context": "https://www.w3.org/ns/activitystreams",
    id: `${BASE_URL}/posts/${post.id}`,
    type: "Note",
    attributedTo: `${BASE_URL}/users/${post.user.username}`,
    content: post.content,
    published: post.createdAt.toISOString(),
    to: ["https://www.w3.org/ns/activitystreams#Public"],
  };
}

export function buildWebFinger(username: string) {
  return {
    subject: `acct:${username}@${new URL(BASE_URL).host}`,
    links: [
      {
        rel: "self",
        type: "application/activity+json",
        href: `${BASE_URL}/users/${username}`,
      },
    ],
  };
}
