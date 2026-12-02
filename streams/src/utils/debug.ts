/**
 * Minimal replacement for the `debug` package.
 *
 * Logging is enabled by setting `localStorage.debug` to a namespace prefix
 * (e.g. `msl:` or `*`), same convention as the original package.
 */
type Logger = (...args: unknown[]) => void

const noop: Logger = () => {
  /* disabled */
}

function enabledPattern(): string | null {
  try {
    return typeof localStorage !== 'undefined'
      ? localStorage.getItem('debug')
      : null
  } catch {
    return null
  }
}

export default function debug(namespace: string): Logger {
  const pattern = enabledPattern()
  if (
    pattern === null ||
    !(pattern === '*' || namespace.startsWith(pattern.replace(/\*$/, '')))
  ) {
    return noop
  }
  return (...args: unknown[]) => console.debug(namespace, ...args)
}
