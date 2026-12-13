export default defineEventHandler(async (event) => {
  const name = getRouterParam(event, 'name')

  try {
    const { stdout: available } = await execFileAsync('kubectl', [
      'config',
      'get-contexts',
      '-o',
      'name'
    ])

    if (!name || !available.trim().split('\n').includes(name)) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Unknown context',
        message: `Context "${name}" does not exist`
      })
    }

    const { stdout: raw } = await execFileAsync('kubectl', [
      `--context=${name}`,
      '--request-timeout=5s',
      'cluster-info'
    ])

    return { raw }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl cluster-info failed',
      message: stderr || message
    })
  }
})
