const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (body, status) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
export async function saveInquiry(request, db) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({ saved: false }, 403);
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return json({ saved: false }, 415);
  if (Number(request.headers.get('Content-Length')) > 2048) return json({ saved: false }, 413);
  let input;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let body = '', size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 2048) {
        await reader.cancel();
        return json({ saved: false }, 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(body + decoder.decode());
  } catch {
    return json({ saved: false }, 400);
  }
  const { id, name, phone, course } = input ?? {};
  if (typeof id !== 'string' || !uuid.test(id) || typeof name !== 'string' || !name.trim() || name.length > 100 ||
      typeof phone !== 'string' || !/^\+[1-9]\d{6,14}$/.test(phone) || !['ba', 'qa', 'help'].includes(course)) {
    return json({ saved: false }, 422);
  }
  try {
    const saved = await db.prepare(
      'INSERT INTO inquiries (id, name, phone, course) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING'
    ).bind(id, name.trim(), phone, course).run();
    if (saved.meta.changes === 0) {
      const row = await db.prepare('SELECT name, phone, course FROM inquiries WHERE id = ?').bind(id).first();
      if (!row || row.name !== name.trim() || row.phone !== phone || row.course !== course) return json({ saved: false }, 409);
    }
    return json({ saved: true }, 200);
  } catch {
    return json({ saved: false }, 503);
  }
}
