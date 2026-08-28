const WP_URL = process.env.NEXT_PUBLIC_WP_URL || 'https://cms.bytamarajewels.cl';
const WP_HOST =
  process.env.WP_HOST ||
  new URL(WP_URL).hostname ||
  'cms.bytamarajewels.cl';
const WP_SERVER_IP = process.env.WP_SERVER_IP;

function buildUrls(baseUrl: string, apiPath: string, searchParams?: URLSearchParams) {
  const query = searchParams?.toString();
  const suffix = query ? `?${query}` : '';

  return [
    `${baseUrl}/wp-json${apiPath}${suffix}`,
    `${baseUrl}/index.php?rest_route=${encodeURIComponent(apiPath)}${query ? `&${query}` : ''}`,
  ];
}

function getRequestBases() {
  const bases: Array<{ url: string; headers?: HeadersInit }> = [
    { url: WP_URL },
  ];

  if (WP_SERVER_IP) {
    bases.push({
      url: `https://${WP_SERVER_IP}`,
      headers: { Host: WP_HOST },
    });
  }

  return bases;
}

async function parseJsonResponse<T>(response: Response): Promise<T | null> {
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    return null;
  }

  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function wpFetch<T>(
  apiPath: string,
  options: {
    searchParams?: Record<string, string | number | undefined>;
    cache?: RequestCache;
    tags?: string[];
    revalidate?: number;
  } = {}
): Promise<T> {
  const params = new URLSearchParams();
  if (options.searchParams) {
    for (const [key, value] of Object.entries(options.searchParams)) {
      if (value !== undefined && value !== '') {
        params.set(key, String(value));
      }
    }
  }

  const bases = getRequestBases();
  let lastError: Error | null = null;

  for (const base of bases) {
    const urls = buildUrls(base.url, apiPath, params.size ? params : undefined);

    for (const url of urls) {
      try {
        const response = await fetch(url, {
          cache: options.cache,
          headers: base.headers,
          next: {
            ...(options.tags ? { tags: options.tags } : {}),
            ...(options.revalidate !== undefined ? { revalidate: options.revalidate } : {}),
          },
        });

        if (!response.ok) {
          lastError = new Error(`HTTP ${response.status} for ${apiPath}`);
          continue;
        }

        const data = await parseJsonResponse<T>(response);
        if (data !== null) {
          return data;
        }

        lastError = new Error(`Non-JSON response for ${apiPath}`);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
      }
    }
  }

  throw lastError ?? new Error(`Failed to fetch ${apiPath}`);
}

export async function wpFetchSafe<T>(
  apiPath: string,
  options: Parameters<typeof wpFetch>[1] = {},
  fallback: T
): Promise<T> {
  try {
    return await wpFetch<T>(apiPath, options);
  } catch (error) {
    console.error(`[WP API] ${apiPath}:`, error);
    return fallback;
  }
}
