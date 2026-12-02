## 13.3.3-slim1

- Reduced the repository to the `streams` package and the browser build only.
- Kept only WSSource, RtspParser, H264Depay, Mp4Muxer, MseSink, JPEGDepay and
  CanvasSink (plus protocol helpers, Clock and Scheduler).
- Removed runtime dependencies `ws`, `ts-md5`, `debug`, `process`
  (`process`/`buffer`/`stream-browserify` are bundled as before).
- Replaced `tsx` test runner with an esbuild-based script.
- Updated esbuild 0.23 → 0.28, TypeScript 5.5 → 5.9, jsdom 24 → 31.
- `media-stream-library.min.js`: 160 KiB → 125 KiB (gzip 48 → 38 KiB).

## 13.3.3 (upstream)

See https://github.com/AxisCommunications/media-stream-library-js
