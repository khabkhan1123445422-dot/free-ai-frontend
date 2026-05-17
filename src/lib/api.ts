/**
 * Professional API client
 * All requests go through Next.js proxy → Python backend
 * Browser never sees the Python server URL
 */

// ─── Base URL (proxy route, same origin — no CORS ever) ───────────────────────
const BASE = '/api/tools';

// ─── Typed response wrapper ───────────────────────────────────────────────────
export interface ApiResult<T = Record<string, unknown>> {
  success: boolean;
  error?: string;
  [key: string]: unknown;
}

// ─── Internal helpers ─────────────────────────────────────────────────────────
async function post<T>(path: string, body: FormData | object): Promise<ApiResult<T>> {
  const isForm = body instanceof FormData;
  const res = await fetch(`${BASE}/${path}`, {
    method: 'POST',
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body:    isForm ? body : JSON.stringify(body),
  });
  return res.json();
}

async function get<T>(path: string, params: Record<string, string> = {}): Promise<ApiResult<T>> {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE}/${path}${qs ? `?${qs}` : ''}`);
  return res.json();
}

function form(...pairs: [string, string | File | Blob][]): FormData {
  const fd = new FormData();
  for (const [k, v] of pairs) fd.append(k, v);
  return fd;
}

// ─── Public API client ────────────────────────────────────────────────────────
export const apiClient = {

  // ── Image tools ──────────────────────────────────────────────────────────────
  aiUpscale(file: File, scale: number = 2) {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('scale', String(scale));
    return post('ai-upscale', fd);
  },

  optimizeImage(
    file: File,
    quality: number,
    format?: string,
    maxWidth?: number,
    maxHeight?: number,
    upscale: number = 1
  ) {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('quality', String(quality));
    fd.append('upscale', String(upscale));
    if (format)   fd.append('format',     format);
    if (maxWidth)  fd.append('max_width',  String(maxWidth));
    if (maxHeight) fd.append('max_height', String(maxHeight));
    return post('image-optimizer', fd);
  },

  watermarkImage(
    file: File,
    type: 'text' | 'image',
    params: {
      text?: string;
      logo?: File | null;
      font_size?: number;
      color?: string;
      opacity?: number;
      rotation?: number;
      tile?: boolean;
      tile_spacing?: number;
      pos_x?: number;
      pos_y?: number;
      scale?: number;
    }
  ) {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('watermark_type', type);
    if (params.text) fd.append('text', params.text);
    if (params.logo) fd.append('logo', params.logo);
    if (params.font_size !== undefined) fd.append('font_size', String(params.font_size));
    if (params.color) fd.append('color', params.color);
    if (params.opacity !== undefined) fd.append('opacity', String(params.opacity));
    if (params.rotation !== undefined) fd.append('rotation', String(params.rotation));
    if (params.tile !== undefined) fd.append('tile', String(params.tile));
    if (params.tile_spacing !== undefined) fd.append('tile_spacing', String(params.tile_spacing));
    if (params.pos_x !== undefined) fd.append('pos_x', String(params.pos_x));
    if (params.pos_y !== undefined) fd.append('pos_y', String(params.pos_y));
    if (params.scale !== undefined) fd.append('scale', String(params.scale));

    return post('watermark', fd);
  },

  // ── Code tools ────────────────────────────────────────────────────────────────
  formatCode(code: string, language: string, indent: number) {
    return post('code-formatter', { code, language, indent });
  },

  // ── Utility tools ─────────────────────────────────────────────────────────────
  generatePassword(
    length: number,
    uppercase: boolean,
    lowercase: boolean,
    digits: boolean,
    special: boolean,
    count: number = 1
  ) {
    return get('password-generator', {
      length: String(length),
      uppercase: String(uppercase),
      lowercase: String(lowercase),
      digits:    String(digits),
      special:   String(special),
      count:     String(count),
    });
  },

  countWords(text: string, topN: number = 10) {
    return post('word-counter', { text, top_n: topN });
  },

  pickColor(color: string, shades: number = 10) {
    return get('color-picker', { color, shades: String(shades) });
  },

  // ── PDF tools ─────────────────────────────────────────────────────────────────
  mergePDFs(files: File[]) {
    const fd = new FormData();
    files.forEach(f => fd.append('files', f));
    return post('pdf-merge', fd);
  },

  splitPDF(file: File, ranges: string, type: 'single' | 'multiple' = 'single') {
    return post('pdf-split', form(
      ['file', file], ['ranges', ranges], ['type', type]
    ));
  },

  compressPDF(file: File) {
    return post('pdf-compress', form(['file', file]));
  },

  passwordPDF(file: File, password: string, action: 'protect' | 'unlock') {
    return post('pdf-password', form(
      ['file', file], ['password', password], ['action', action]
    ));
  },

  watermarkPDF(file: File, text: string) {
    return post('pdf-watermark', form(['file', file], ['text', text]));
  },

  watermarkPDFImage(file: File, watermark: File) {
    return post('pdf-watermark', form(['file', file], ['image', watermark]));
  },

  pdfToWord(file: File) {
    return post('pdf-to-word', form(['file', file]));
  },

  wordToPdf(file: File) {
    return post('word-to-pdf', form(['file', file]));
  },

  epubToPdf(file: File) {
    return post('epub-to-pdf', form(['file', file]));
  },

  excelToPdf(file: File) {
    return post('excel-to-pdf', form(['file', file]));
  },

  pdfToExcel(file: File) {
    return post('pdf-to-excel', form(['file', file]));
  },
};
