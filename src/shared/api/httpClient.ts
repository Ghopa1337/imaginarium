const API_URL = process.env.EXPO_PUBLIC_API_URL;

type RequestOptions = RequestInit & {
  path: string;
};

export async function requestJson<TResponse>({ path, ...options }: RequestOptions) {
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers,
    ...options
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<TResponse>;
}
