import { cdnUrl } from "@/config/cdn";
import sizes from "./sizes.json";

const prefix = "/works/brand-film/quick-n-body-v1-a1988f9/";
const segmentSizes = new Map(Object.entries(sizes));

function reject(status: number, size?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (status === 416 && size) headers.set("Content-Range", "bytes */" + size);
  return new Response(null, { status, headers });
}

// Keep manifests and init files local. Measure throughput on the actual media path from the first segment.
async function serve(request: Request, context: { params: Promise<{ file: string }> }) {
  const { file } = await context.params;
  const size = segmentSizes.get(file);
  if (!size) return reject(404);

  const range = request.method === "GET" ? request.headers.get("range") : null;
  const headers = new Headers({ "Accept-Encoding": "identity" });
  let start = 0, end = size - 1;
  if (range !== null) {
    const m = /^bytes=(\d*)-(\d*)$/i.exec(range);
    if (!m || (!m[1] && !m[2])) return reject(416, size);
    start = m[1] ? Number(m[1]) : Math.max(size - Number(m[2]), 0);
    if (m[1] && m[2]) end = Math.min(end, Number(m[2]));
    if (start > end) return reject(416, size);
    headers.set("Range", "bytes=" + start + "-" + end);
  }

  try {
    const upstream = await fetch(cdnUrl(prefix + file), {
      method: request.method, headers, cache: "no-store", redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(30000)]),
    });
    const span = "bytes " + start + "-" + end + "/" + size;
    if (upstream.status !== (range ? 206 : 200) ||
        (range && upstream.headers.get("content-range") !== span) ||
        Number(upstream.headers.get("content-length")) !== end - start + 1 ||
        !/^(application\/octet-stream|video\/iso\.segment|video\/mp4)(;|$)/i.test(upstream.headers.get("content-type") ?? "")) {
      await upstream.body?.cancel();
      return reject(502);
    }
    // Only cache complete immutable objects publicly. Never forward origin cookies.
    const result = new Headers({
      "Content-Type": "video/iso.segment",
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": range ? "private, max-age=31536000, immutable" : "public, max-age=31536000, immutable",
    });
    if (range) result.set("Content-Range", span);
    if (!range && request.method === "GET") result.set("Vercel-CDN-Cache-Control", "public, s-maxage=31536000");
    return new Response(upstream.body, { status: upstream.status, headers: result });
  } catch {
    return reject(502);
  }
}

export { serve as GET, serve as HEAD };
