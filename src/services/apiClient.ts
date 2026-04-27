export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

interface GetOptions {
  signal?: AbortSignal
  /** Override default 5s timeout. */
  timeoutMs?: number
}

const DEFAULT_TIMEOUT = 5000

async function fetchWithTimeout(
  url: string,
  opts: GetOptions,
): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(
    () => controller.abort(new Error('timeout')),
    opts.timeoutMs ?? DEFAULT_TIMEOUT,
  )
  if (opts.signal) {
    if (opts.signal.aborted) controller.abort(opts.signal.reason)
    else opts.signal.addEventListener('abort', () => controller.abort(opts.signal?.reason))
  }
  try {
    return await fetch(url, { signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

export const apiClient = {
  async get<T>(url: string, opts: GetOptions = {}): Promise<T> {
    const attempt = async (): Promise<Response> => fetchWithTimeout(url, opts)

    let res: Response
    try {
      res = await attempt()
      // Retry once on 5xx
      if (res.status >= 500 && res.status < 600) {
        res = await attempt()
      }
    } catch (err) {
      // Retry once on network/abort errors (but not user-cancelled)
      if (opts.signal?.aborted) throw err
      try {
        res = await attempt()
      } catch (retryErr) {
        const msg =
          (retryErr as Error).message === 'timeout'
            ? 'Request timed out'
            : 'Network error'
        throw new ApiError(msg, 0)
      }
    }

    if (!res.ok) {
      throw new ApiError(`Request failed (${res.status})`, res.status)
    }

    try {
      return (await res.json()) as T
    } catch {
      throw new ApiError('Invalid response body', res.status)
    }
  },
}
