/**
 * Catch-all proxy: /api/tools/* → Python backend
 * All tool requests go through Next.js — never exposed to the browser
 */
import { NextRequest, NextResponse } from 'next/server';

const PYTHON_API = process.env.PYTHON_API_URL || 'http://127.0.0.1:5000';
const TIMEOUT_MS = 60_000; // 60 s for heavy PDF jobs

async function proxy(req: NextRequest, slug: string[]) {
  const path = slug.join('/');
  const search = req.nextUrl.searchParams.toString();
  const target = `${PYTHON_API}/api/${path}${search ? `?${search}` : ''}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    // Forward body + content-type as-is (handles multipart AND json)
    const contentType = req.headers.get('content-type') ?? '';
    const body = req.method === 'GET' ? undefined : await req.arrayBuffer();

    const upstream = await fetch(target, {
      method: req.method,
      headers: body ? { 'content-type': contentType } : {},
      body: body ? Buffer.from(body) : undefined,
      signal: controller.signal,
    });

    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return NextResponse.json(
        { success: false, error: 'Request timed out. Try a smaller file.' },
        { status: 504 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Python backend is offline. Start it with: python app.py' },
      { status: 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(req: NextRequest, { params }: { params: { slug: string[] } }) {
  return proxy(req, params.slug);
}
export async function POST(req: NextRequest, { params }: { params: { slug: string[] } }) {
  return proxy(req, params.slug);
}
