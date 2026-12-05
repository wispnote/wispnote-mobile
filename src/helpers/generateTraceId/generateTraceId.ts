import { HEX_CHARACTERS } from './generateTraceId.constants';

function generateTraceId(byteLength: number): string {
  let traceId = '';

  for (let index = 0; index < byteLength * 2; index += 1) {
    traceId += HEX_CHARACTERS[Math.floor(Math.random() * HEX_CHARACTERS.length)];
  }

  return traceId;
}

export default generateTraceId;
