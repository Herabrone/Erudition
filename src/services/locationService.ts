import type { Coords } from '@/types/location'

export class GeolocationError extends Error {
  code: 'unsupported' | 'denied' | 'unavailable' | 'timeout'
  constructor(code: GeolocationError['code'], message: string) {
    super(message)
    this.code = code
  }
}

/**
 * Wrap navigator.geolocation in a Promise.
 * Caller is responsible for handling rejections (deny, timeout, etc.).
 */
export function getBrowserLocation(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(
        new GeolocationError(
          'unsupported',
          'Geolocation is not supported in this browser.',
        ),
      )
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        })
      },
      (err) => {
        const code: GeolocationError['code'] =
          err.code === err.PERMISSION_DENIED
            ? 'denied'
            : err.code === err.TIMEOUT
              ? 'timeout'
              : 'unavailable'
        reject(new GeolocationError(code, err.message))
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 30 * 60 * 1000,
      },
    )
  })
}
