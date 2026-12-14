export default defineEventHandler(async (event) => {
  const node = getRouterParam(event, 'node')

  try {
    const context = await validateContext(event)

    if (!node) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing node',
        message: 'A node is required'
      })
    }

    try {
      await execKubectl([`--context=${context}`, 'get', 'node', node])
    } catch (error) {
      if (isError(error)) throw error

      const { stderr = '' } = error as Error & { stderr?: string }
      if (stderr.includes('NotFound')) {
        throw createError({
          statusCode: 404,
          statusMessage: 'Unknown node',
          message: `Node "${node}" does not exist`
        })
      }
      throw error
    }

    const { stdout: raw } = await execKubectl([
      `--context=${context}`,
      'get',
      'pods',
      '-A',
      `--field-selector=spec.nodeName=${node}`
    ])

    // RESTARTS can contain spaces (e.g. "1 (5m ago)"), so slice by header offsets instead of splitting on whitespace.
    // Match whole words so NAME doesn't resolve to the start of NAMESPACE
    const [header = '', ...rows] = raw.trimEnd().split('\n')
    const offsets = [
      'NAMESPACE',
      'NAME',
      'READY',
      'STATUS',
      'RESTARTS',
      'AGE'
    ].map(column => header.search(new RegExp(`\\b${column}\\b`)))
    const cell = (row: string, index: number) =>
      row.slice(offsets[index], offsets[index + 1]).trim()

    const pods = raw.trim()
      ? rows.map(
          (row): NodePodItem => ({
            namespace: cell(row, 0),
            name: cell(row, 1),
            ready: cell(row, 2),
            status: cell(row, 3),
            restarts: cell(row, 4),
            age: cell(row, 5)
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
