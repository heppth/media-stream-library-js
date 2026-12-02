# media-stream-library (slim fork)

Slim, browser-only fork of
[AxisCommunications/media-stream-library-js](https://github.com/AxisCommunications/media-stream-library-js)
13.3.3. Only the `streams` package is kept, reduced to the components needed
to play RTSP-over-WebSocket camera streams:

| Export        | Purpose                                  |
| ------------- | ---------------------------------------- |
| `WSSource`    | WebSocket source                         |
| `RtspParser`  | RTSP/RTP/RTCP/SDP parsing                |
| `H264Depay`   | H.264 depacketizer                       |
| `Mp4Muxer`    | Fragmented MP4 muxer (H.264/AAC)         |
| `MseSink`     | Media Source Extensions sink (`<video>`) |
| `JPEGDepay`   | MJPEG depacketizer                       |
| `CanvasSink`  | Canvas sink (`<canvas>`)                 |
| `MessageType` | Message type enum                        |

The IIFE bundle (`dist/media-stream-library.min.js`) exposes these on the
global `mediaStreamLibrary` and also sets `window.Buffer`.

Removed compared to upstream: overlay, player, examples, tools, Node.js
entry point, all pipelines, RTSP session/auth, HTTP sources, ONVIF/AAC/basic
depay, recorder/replayer, inspector, TCP and WebSocket server components.
The package has **no runtime dependencies** (`ws`, `ts-md5` and `debug`
are gone; debug logging is enabled via `localStorage.debug = 'msl:*'`).

See [HOWTOBUILD.md](HOWTOBUILD.md) for building.
