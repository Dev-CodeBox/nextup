import { extractText, getDocumentProxy } from "unpdf";

export async function parseResumeFromUrl(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to download resume");
    }

    const arrayBuffer = await response.arrayBuffer();

    const uint8Array = new Uint8Array(arrayBuffer);

    const pdf = await getDocumentProxy(uint8Array);

    const { text } = await extractText(pdf, {
      mergePages: true,
    });

    return text;
  } catch (error) {
    throw error;
  }
}
