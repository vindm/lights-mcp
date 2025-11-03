import { TransformStream } from 'stream/web';
import { TextDecoder, TextEncoder } from 'util';
import JSDOMEnvironment from 'jest-environment-jsdom';
import { Request, Response } from 'undici';

// https://github.com/facebook/jest/blob/v29.4.3/website/versioned_docs/version-29.4/Configuration.md#testenvironment-string
export default class FixJSDOMEnvironment extends JSDOMEnvironment {
  constructor(...args: ConstructorParameters<typeof JSDOMEnvironment>) {
    super(...args);

    // FIXME https://github.com/jsdom/jsdom/issues/3363
    this.global.structuredClone = structuredClone;

    // the following globals are added  because MSW v2 requires Web APIs that jsdom doesn't provide by default
    // @ts-expect-error - TextDecoder types are compatible
    this.global.TextEncoder = TextEncoder;
    // @ts-expect-error - TextDecoder types are compatible
    this.global.TextDecoder = TextDecoder;
    // @ts-expect-error - undici types are compatible
    this.global.Request = Request;
    // @ts-expect-error - undici types are compatible
    this.global.Response = Response;
    // @ts-expect-error - Stream types are compatible
    this.global.TransformStream = TransformStream;
    // @ts-expect-error - BroadcastChannel is not in Node.js types
    this.global.BroadcastChannel = class BroadcastChannel {
      constructor(public name: string) {}
      /* eslint-disable @typescript-eslint/no-empty-function */
      postMessage() {}
      close() {}
      addEventListener() {}
      removeEventListener() {}
      /* eslint-enable @typescript-eslint/no-empty-function */
    };
  }
}
