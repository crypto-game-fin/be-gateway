export const getErrorMessage = (error: unknown): string => {
  let message: string;
  if (error instanceof Error) {
    message = `${error.message}`;
  } else if (error && typeof error === 'object' && 'message' in error) {
    message = `${String(error.message)}`;
  } else if (typeof error === 'string') {
    message = error;
  } else {
    message = `caught unknow error`;
  }
  return message;
};

export const dataToBuffer = <T>(data: T): Buffer => {
  let jsonData: string;

  if (typeof data === 'object' && data !== null) {
    if (data instanceof Map) {
      jsonData = JSON.stringify(Array.from(data.entries()));
    } else {
      jsonData = JSON.stringify(data);
    }
  } else {
    jsonData = JSON.stringify(data);
  }
  return Buffer.from(jsonData);
};

export const bufferToData = <T>(buffer: Buffer) => {
  const bufferToString = buffer.toString();
  try {
    const parsedData = JSON.parse(bufferToString);
    if (Array.isArray(parsedData)) {
      return new Map(parsedData) as T;
    }
    return parsedData as T;
  } catch (error) {
    return bufferToString as T;
  }
};
