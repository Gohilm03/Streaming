declare module '@cycjimmy/jsmpeg-player' {
  interface JSMpegPlayerOptions {
    canvas: HTMLCanvasElem
    autoplay?: boolean;
    loop?: boolean;
    // Add other options as needed
  }

  class Player {
    constructor(url: string, options: JSMpegPlayerOptions);
    destroy(): void;
    // Add other methods/properties as needed
  }

  const JSMpeg: {
    Player: typeof Player;
    // Add other JSMpeg properties/methods as needed
  };

  export default JSMpeg;
}