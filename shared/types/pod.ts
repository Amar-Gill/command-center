export type PodItem = {
  name: string
  ready: string
  status: string
  restarts: string
  age: string
}

export type NodePodItem = PodItem & {
  namespace: string
}
