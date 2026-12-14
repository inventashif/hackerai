// Parse only a direct composer submission, never a transcript or an excerpt.
export const connectionSummary =
  "Chrome verified this chat. Use Page text or Selected text in the side panel to share an excerpt. To open a site, type “open example.org” and review the link.";
export const addressHint =
  "Enter an HTTPS website address, for example “open example.org”.";

// How long a Full access grant lasts, and how many remembered approvals are
// kept. Both are enforced by permissions.js.
export const GRANT_DAYS = 30;
export const ALWAYS_ALLOW_LIMIT = 30;

export const MODES = {
  ask: "Ask for approval",
  auto: "Approve for me",
  task: "Full access · this chat",
};

// Every browser operation that can require approval. risk decides what
// Approve for me may run without asking: reads only.
export const OPERATIONS = {
  open_link: { risk: "act", label: "Open a reviewed link" },
  navigate: { risk: "act", label: "Navigate the current tab" },
  click: { risk: "act", label: "Click on the page" },
  type: { risk: "sensitive", label: "Type into the page" },
  scroll: { risk: "act", label: "Scroll the page" },
  read_console: { risk: "read", label: "Read console messages" },
  read_network: { risk: "read", label: "Read network activity" },
  read_dom: { risk: "read", label: "Read the DOM and page source" },
  read_scripts: { risk: "read", label: "List JavaScript sources" },
  read_storage: { risk: "sensitive", label: "Read browser storage" },
  read_cookies: { risk: "sensitive", label: "Read cookies" },
  screenshot: { risk: "read", label: "Capture a screenshot" },
};

/**
 * Accept a bare domain or an HTTPS address and return a normalized HTTPS URL.
 * @param {string} destination
 */
export function website(destination) {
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

const actionWords = /\b(?:and|then|why|what|how|explain|summar)/i;

/**
 * @param {string} raw
 * @param {boolean} [followUp]
 * @returns {{kind:"status"} | {kind:"open",url:string|null} |
 *   {kind:"navigate",url:string|null} |
 *   {kind:"action",action:"click",target:string} |
 *   {kind:"action",action:"type",text:string,target?:string} |
 *   {kind:"action",action:"scroll",direction:string} | null}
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

  // Page actions run through the permission model. Keep ordinary questions
  // in chat: a trailing question mark or an explanatory clause is not a
  // command.
  const action =
    /^(?:please |can you )?(click|type|scroll|navigate)\b(.*)$/i.exec(text);
  if (action && !/[?]$/.test(text) && !actionWords.test(action[2])) {
    const rest = action[2].trim();
    const verb = action[1].toLowerCase();
    if (verb === "click") {
      const target = rest.replace(/^(?:on|the) +/i, "").trim();
      if (target) return { kind: "action", action: "click", target };
    }
    if (verb === "type") {
      const match = /^(.+?)(?: +into +(.+))?$/i.exec(rest);
      if (match)
        return {
          kind: "action",
          action: "type",
          text: match[1].replace(/^["']|["']$/g, ""),
          ...(match[2] && { target: match[2] }),
        };
    }
    if (verb === "scroll") {
      const direction =
        /^(?:to +)?(top|up|down|bottom)/i.exec(rest)?.[1]?.toLowerCase() ||
        "down";
      return { kind: "action", action: "scroll", direction };
    }
    const dest = rest
      .replace(/^to +/i, "")
      .replace(/ +in (?:my |the )?(?:browser|chrome|tab)$/i, "")
      .trim();
    if (dest) return { kind: "navigate", url: website(dest) };
  }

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
