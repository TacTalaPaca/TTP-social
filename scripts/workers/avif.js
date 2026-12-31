/* AVIF encoding worker. The module is terminated after every result so its
   WASM heap is released immediately instead of lingering until a page reload. */
self.window = self;
importScripts('../vendor/avif/encoder-data.js', '../vendor/avif/encoder.js');

let modulePromise = null;

function encoder() {
  if (modulePromise) return modulePromise;
  modulePromise = (async () => {
    const b64 = self.AVIF_WASM_GZ;
    if (!b64) throw new Error('missing encoder');
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const wasmBinary = await new Response(stream).arrayBuffer();
    if (typeof self.AVIF_JSQUASH !== 'function') throw new Error('missing encoder module');
    return self.AVIF_JSQUASH({ wasmBinary });
  })();
  return modulePromise;
}

self.onmessage = async (e) => {
  const { id, data, width, height } = e.data || {};
  try {
    const mod = await encoder();
    const out = mod.encode(new Uint8Array(data), width, height, {
      quality: 60,
      qualityAlpha: -1,
      denoiseLevel: 0,
      tileRowsLog2: 0,
      tileColsLog2: 0,
      speed: 6,
      subsample: 1,
      chromaDeltaQ: true,
      sharpness: 0,
      tune: 2,
      enableSharpYUV: true,
      bitDepth: 8,
      lossless: false
    });
    if (!out || !out.byteLength) throw new Error('encode failed');
    const buf = out instanceof ArrayBuffer ? out : out.buffer;
    self.postMessage({ id, buf }, [buf]);
  } catch (err) {
    self.postMessage({ id, error: String(err && err.message || err) });
  }
};
