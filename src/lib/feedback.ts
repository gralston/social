const REPO = "https://github.com/gralston/social";

export function getFeedbackUrl(): string {
  const title = "Data issue";
  const body = `**What's wrong:**\n\n**What it should be (with source):**\n`;
  return `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}
