import fs from "node:fs";
import path from "node:path";

// The home page's product screenshot: the Room with a short sample conversation, in a
// phone frame, one image for all four locales (lp-twebaudit04-i1). Images are placed as
// delivered: the file comes from Johannes and lands in public/ under one of these names.
// Until it is there, the home page keeps its text-only hero and the JSON-LD stays as is,
// so the slot fills itself the moment the image is committed.
const CANDIDATES = ["screenshot-room.webp", "screenshot-room.png", "screenshot-room.jpg"];

export type RoomShot = { src: string };

export function roomShot(): RoomShot | null {
  for (const name of CANDIDATES) {
    if (fs.existsSync(path.join(process.cwd(), "public", name))) return { src: `/${name}` };
  }
  return null;
}
