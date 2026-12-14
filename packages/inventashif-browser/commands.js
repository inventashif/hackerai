// Parse only a direct composer submission, never a transcript or an excerpt.
export const connectionSummary =
  "Chrome verified this chat. Use Page text or Selected text in the side panel to share an excerpt. To open a site, type “open example.org” and review the link.";
export const addressHint =
  "Enter an HTTPS website address, for example “open example.org”.";

/** @param {string} destination */
function website(destination) {
  if (/^openbugbounty$/i.test(destination)) return "https://openbugbounty.org/";
  if (destination.length > 2048 || /[^!-~]|\\/.test(destination)) return null;
  const bare = destination.replace(/^https:\/\//i, "");
  const host = bare.split(/[/?#]/, 1)[0];
  if (
    host.length > 253 ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(host) ||
    /\.(?:local|localhost|internal|lan|home|onion)$/i.test(host)
  )
    return null;
  try {
    return new URL("https://" + bare).href;
  } catch {
    return null;
  }
}

/**
 * @param {string} raw
 * @param {boolean} [followUp]
 * @returns {{kind:"status"} | {kind:"open",url:string|null} | null}
 */
export function browserCommand(raw, followUp = false) {
  const text = raw.trim();
  if (/\r|\n/.test(text)) return null;
  const question = text
    .toLowerCase()
    .replace(/[?!.]+$/, "")
    .replace(/^(?:hi|hey|hello|now|please)[, ]+/, "")
    .replace(/^(?:can you |please )?check (?:if |whether )?/, "")
    .replace(/\b(?:the |my |a )?(?:browser|chrome)$/, "browser")
    .replace(
      /\b(?:the |my |a )?(?:browser|chrome) connected$/,
      "browser connected",
    );
  if (
    (followUp && question === "check") ||
    [
      "browser",
      "browser status",
      "browser connection",
      "connection status",
      "browser connected",
      "is browser connected",
      "are you connected",
      "are you connected to browser",
      "can you access browser",
      "do you have access to browser",
      "do you have access to browser connected",
      "you have access to browser",
      "it shows browser connected",
    ].includes(question)
  )
    return { kind: "status" };
  const match =
    /^(?:please |can you )?(?:open|visit|go to|navigate to) +(.+)$/i.exec(text);
  if (!match) return null;
  const dest = match[1]
    .replace(/ +in (?:a new tab|(?:my |the )?(?:browser|chrome))$/i, "")
    .replace(/ +(?:website|site)$/i, "");
  // Keep ordinary questions such as "open the document and summarize it" in chat.
  if (/\s/.test(dest) && !/[.:@]/.test(dest)) return null;
  return { kind: "open", url: website(dest) };
}
