export function execKubectl(args: string[], timeout = '5s') {
  return execFileAsync('kubectl', [`--request-timeout=${timeout}`, ...args])
}
