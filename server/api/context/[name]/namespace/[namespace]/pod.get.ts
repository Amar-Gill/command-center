export default defineEventHandler(async (event) => {
  const namespace = getRouterParam(event, 'namespace')

  try {
    const context = await validateContext(event)

    if (!namespace) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing namespace',
        message: 'A namespace is required'
      })
    }

    try {
      await execKubectl([
        `--context=${context}`,
        'get',
        'namespace',
        namespace
      ])
    } catch (error) {
      if (isError(error)) throw error

      const { stderr = '' } = error as Error & { stderr?: string }
      if (stderr.includes('NotFound')) {
        throw createError({
          statusCode: 404,
          statusMessage: 'Unknown namespace',
          message: `Namespace "${namespace}" does not exist`
        })
      }
      throw error
    }

    const { stdout: raw } = await execKubectl([
      `--context=${context}`,
      `--namespace=${namespace}`,
      'get',
      'pods'
    ])

    // RESTARTS can contain spaces (e.g. "1 (5m ago)"), so slice by header offsets instead of splitting on whitespace
    const [header = '', ...rows] = raw.trimEnd().split('\n')
    const offsets = ['NAME', 'READY', 'STATUS', 'RESTARTS', 'AGE'].map(column =>
      header.indexOf(column)
    )
    const cell = (row: string, index: number) =>
      row.slice(offsets[index], offsets[index + 1]).trim()

    const pods = raw.trim()
      ? rows.map(
          (row): PodItem => ({
            name: cell(row, 0),
            ready: cell(row, 1),
            status: cell(row, 2),
            restarts: cell(row, 3),
            age: cell(row, 4)
          })
        )
      : []

    return { raw, pods }
  } catch (error) {
    if (isError(error)) throw error

    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get pods failed',
      message: stderr || message
    })
  }
})
