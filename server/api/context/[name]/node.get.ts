export default defineEventHandler(async (event) => {
  try {
    const context = await validateContext(event)

    const { stdout: raw } = await execKubectl([
      `--context=${context}`,
      'get',
      'nodes'
    ])

    const [, ...rows] = raw.trim().split('\n')
    const nodes = rows.map((row): NodeItem => {
      const [name = '', status = '', roles = '', age = '', version = ''] = row
        .trim()
        .split(/\s+/)
      return { name, status, roles, age, version }
    })

    return { raw, nodes }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get nodes failed',
      message: stderr || message
    })
  }
})
