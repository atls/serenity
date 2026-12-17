export function cabinetRoutes(origin: string | null) {
  const route = (path: string) => (origin ? new URL(path, origin).href : undefined)
  return {
    portfolioUrl: route('/portfolio'),
    projectsUrl: route('/projects'),
    newProjectUrl: route('/projects/new'),
    repliesUrl: route('/replies'),
  }
}
