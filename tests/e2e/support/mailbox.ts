import { expect } from '@playwright/test';

// Mailpit catches every message of the local database.
const mailbox = 'http://127.0.0.1:56324/api/v1';

async function findMessageId(to: string, kind: string) {
  const query = encodeURIComponent(`to:${to}`);
  const response = await fetch(`${mailbox}/search?query=${query}`);
  const { messages } = await response.json();

  for (const { ID } of messages) {
    const detail = await fetch(`${mailbox}/message/${ID}`);
    if ((await detail.text()).includes(`type=${kind}`)) return ID as string;
  }

  return null;
}

// Returns the path of the link, so it can be opened on the test server.
export async function readMailLink(to: string, kind: 'email' | 'recovery') {
  let id: string | null = null;
  await expect
    .poll(async () => (id = await findMessageId(to, kind)), { timeout: 20_000 })
    .not.toBeNull();

  const response = await fetch(`${mailbox}/message/${id}`);
  const { HTML } = await response.json();
  const link = /href="([^"]*token_hash=[^"]*)"/.exec(HTML);
  if (!link) throw new Error('The message has no confirmation link');

  const url = new URL(link[1].replaceAll('&amp;', '&'));

  return `${url.pathname}${url.search}`;
}
