import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async () => {
  try {
    const { stdout: raw } = await execFileAsync('kubectl', [
      'config',
      'get-contexts'
    ])

    const { stdout: currentClusterInfo } = await execFileAsync('kubectl', [
      'cluster-info'
    ])

    // Columns can be empty (CURRENT, NAMESPACE), so slice by header offsets instead of splitting on whitespace
    const [header = '', ...rows] = raw.trimEnd().split('\n')
    const offsets = ['CURRENT', 'NAME', 'CLUSTER', 'AUTHINFO', 'NAMESPACE'].map(
      column => header.indexOf(column)
    )
    const cell = (row: string, index: number) =>
      row.slice(offsets[index], offsets[index + 1]).trim()

    const contexts = rows.map(
      (row): ContextItem => ({
        current: cell(row, 0) === '*',
        name: cell(row, 1),
        cluster: cell(row, 2),
        authinfo: cell(row, 3),
        namespace: cell(row, 4)
      })
    )

    return { raw, contexts, currentClusterInfo }
  } catch (error) {
    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl config get-contexts failed',
      message: stderr || message
    })
  }
})
