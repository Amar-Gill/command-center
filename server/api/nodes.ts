import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async () => {
  try {
    const { stdout } = await execFileAsync('kubectl', ['get', 'nodes'])
    return stdout
  } catch (error) {
    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get nodes failed',
      message: stderr || message
    })
  }
})
