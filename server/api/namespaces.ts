import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async () => {
  try {
    const { stdout: raw } = await execFileAsync('kubectl', ['get', 'namespaces'])

    const [, ...rows] = raw.trim().split('\n')
    const namespaces = rows.map((row): NamespaceItem => {
      const [name = '', status = '', age = ''] = row.trim().split(/\s+/)
      return { name, status, age }
    })

    return { raw, namespaces }
  } catch (error) {
    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get namespaces failed',
      message: stderr || message
    })
  }
})
