export default defineEventHandler(async (event) => {
  try {
    const context = await validateContext(event)

    const { stdout: raw } = await execKubectl([
      `--context=${context}`,
      'get',
      'namespaces'
    ])

    const [, ...rows] = raw.trim().split('\n')
    const namespaces = rows.map((row): NamespaceItem => {
      const [name = '', status = '', age = ''] = row.trim().split(/\s+/)
      return { name, status, age }
    })

    return { raw, namespaces }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get namespaces failed',
      message: stderr || message
    })
  }
})
