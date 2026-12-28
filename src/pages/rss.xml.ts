import { getCollection } from 'astro:content';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET() {
  const notes = await getCollection('notes');
  const sorted = notes.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
  );

  const site = 'https://nikhilsahani.com';
  const lastBuildDate =
    sorted.length > 0 ? new Date(sorted[0].data.date).toUTCString() : new Date().toUTCString();

  const itemsXml = sorted
    .map((note) => {
      const url = `${site}/notes/${note.id}/`;
      const pubDate = new Date(note.data.date).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(note.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(note.data.tag)}</category>`,
        `      <description>${escapeXml(note.data.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Nikhil Sahani — Engineering Notes</title>',
    `    <link>${site}/notes/</link>`,
    '    <description>Engineering notes on backend systems, AI dev workflows, and tools I build.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
