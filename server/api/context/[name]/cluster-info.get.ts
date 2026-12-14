export default defineEventHandler(async (event) => {
  try {
    const context = await validateContext(event)

    const { stdout: raw } = await execKubectl([
      `--context=${context}`,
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
