/**
 * Copy text that is still being prepared, such as a summary that needs a share link
 * saved first. Safari only allows a clipboard write straight after a tap, so the write
 * starts at once and the text fills in when it is ready. Browsers without ClipboardItem
 * fall back to a plain write once the text resolves.
 */
export async function copyWhenReady(text: Promise<string>): Promise<void> {
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
    try {
      const blob = text.then((value) => new Blob([value], { type: "text/plain" }));
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
      return;
    } catch {
      // Older ClipboardItem builds reject a promise. Fall through to a plain write.
    }
  }
  await navigator.clipboard.writeText(await text);
}
