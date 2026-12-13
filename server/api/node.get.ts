export default defineEventHandler(async () => {
  try {
    const { stdout: raw } = await execFileAsync('kubectl', ['get', 'nodes'])

    const [, ...rows] = raw.trim().split('\n')
    const nodes = rows.map((row): NodeItem => {
      const [name = '', status = '', roles = '', age = '', version = ''] = row
        .trim()
        .split(/\s+/)
      return { name, status, roles, age, version }
    })

    return { raw, nodes }
  } catch (error) {
    const { stderr, message } = error as Error & { stderr?: string }
    throw createError({
      statusCode: 500,
      statusMessage: 'kubectl get nodes failed',
      message: stderr || message
    })
  }
})
