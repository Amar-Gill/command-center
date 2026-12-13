import type { H3Event } from 'h3'

export async function kubectlInContext(event: H3Event, args: string[]) {
  const name = getRouterParam(event, 'name')

  try {
    const { stdout } = await execFileAsync('kubectl', [
      'config',
      'get-contexts',
      '-o',
      'name'
    ])

    if (!name || !stdout.trim().split('\n').includes(name)) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Unknown context',
        message: `Context "${name}" does not exist`
      })
    }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl config get-contexts failed',
      message: stderr || message
    })
  }

  return execFileAsync('kubectl', [
    `--context=${name}`,
    '--request-timeout=5s',
    ...args
  ])
}
