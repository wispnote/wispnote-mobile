import generateTraceId from 'helpers/generateTraceId';

function generateId(): string {
  return `${Date.now().toString(36)}-${generateTraceId(8)}`;
}

export default generateId;
