const WP_URL = process.env.NEXT_PUBLIC_WP_URL || 'https://cms.bytamarajewels.cl';

function buildUrls(apiPath: string, searchParams?: URLSearchParams) {
  const query = searchParams?.toString();
  const suffix = query ? `?${query}` : '';

  return [
    `${WP_URL}/wp-json${apiPath}${suffix}`,
    `${WP_URL}/index.php?rest_route=${encodeURIComponent(`${apiPath}${suffix}`)}`,
  ];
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

  const urls = buildUrls(apiPath, params.size ? params : undefined);
  let lastError: Error | null = null;

  for (const url of urls) {
    try {
      const response = await fetch(url, {
        cache: options.cache,
        next: {
          ...(options.tags ? { tags: options.tags } : {}),
          ...(options.revalidate !== undefined ? { revalidate: options.revalidate } : {}),
        },
      });

      if (!response.ok) {
        lastError = new Error(`HTTP ${response.status} for ${apiPath}`);
        continue;
      }

      return (await response.json()) as T;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }

  throw lastError ?? new Error(`Failed to fetch ${apiPath}`);
}
