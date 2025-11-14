const NodeMediaServer = require('node-media-server');

const config = {
  rtmp: {
    port: 1935,
    chunk_size: 60000,
    gop_cache: true,
    ping: 30,
    ping_timeout: 60
  },
  http: {
    port: 8000,
    mediaroot: './media',
    allow_origin: '*'
  },
  trans: {
          ffmpeg: process.env.FFMPEG_PATH || 'C:/ffmpeg/bin/ffmpeg.exe',    tasks: [
      {
        app: 'live',
        hls: true,
        hlsFlags: '[hls_time=2:hls_list_size=3:hls_flags=delete_segments]',
        dash: true,
        dashFlags: '[f=dash:window_size=3:extra_window_size=5]'
      }
    ]
  },
  rtsp: {
    port: 8554,
    app: 'live'
  }
};

var nms = new NodeMediaServer(config)
nms.run();

console.log('Node Media Server is running...');
console.log('RTMP server listening on port 1935');
console.log('HTTP server listening on port 8000');
console.log('RTSP server listening on port 8554');
