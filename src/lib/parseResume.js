import { extractText } from "unpdf";

export async function parseResumeFromUrl(url) {
  const res = await fetch(url);

  const buffer = Buffer.from(await res.arrayBuffer());

  const { text } = await extractText(buffer);

  return text;
}
