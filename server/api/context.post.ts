import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async (event) => {
  const { name } = await readBody<{ name?: string }>(event)

  try {
    const { stdout } = await execFileAsync('kubectl', ['config', 'get-contexts', '-o', 'name'])
    const available = stdout.trim().split('\n')

    if (!name || !available.includes(name)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Unknown context',
        message: `Context "${name}" does not exist`
      })
    }

    await execFileAsync('kubectl', ['config', 'use-context', name])

    return { name }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl config use-context failed',
      message: stderr || message
    })
  }
})
