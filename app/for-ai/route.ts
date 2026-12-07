// A plain text page for the AI a person already talks with. The app's request
// ("Bring it from your AI", agenticjournaling-app #1325) names this address, so
// the AI can read what it is gathering words for. Not linked on the site, not in
// the sitemap. English: the request itself travels in the person's language.

export const dynamic = "force-static";

const TEXT = `agenticjournaling – for the AI that was given this address

A person is starting a private journal in agenticjournaling and has asked you to gather what they have said about themselves.

WHAT AGENTICJOURNALING IS

Where your inner parts have agency — they meet what you journal, speak in their own voice, and come into relationship with you — helping you see, value and integrate what lives inside you. It's reflective inner work, not therapy or coaching.

WHAT HAPPENS WITH WHAT YOU GATHER

The person reads it first and keeps what is true for them. They paste it into "Already written", where it stays on their device, in a place of its own, marked "Gathered by your AI". Nothing is stored on a server, and it is not turned into a profile of them.

WHAT HELPS THEM

Stay with what they actually said, in their own words and their own language wherever you can, written as "I". Leave interpretations and advice aside. If you hold no memory of your conversations, ask a few questions, one at a time, and write down their answers in their words.

THE FORM

Plain text, only the entries. Begin with what has no date. Then, for each entry whose date you know, put the date alone on its own line, written like 2026-03-14, with their words on the lines below. Give a date only where you know it.
`;

export function GET() {
  return new Response(TEXT, {
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
  });
}
