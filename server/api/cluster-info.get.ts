import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async () => {
  try {
    const { stdout: raw } = await execFileAsync('kubectl', ['cluster-info'])

    return { raw }
  } catch (error) {
    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl cluster-info failed',
      message: stderr || message
    })
  }
})
