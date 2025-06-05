// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import NotFound from 'core/components/404-page'
import { Route, RouteObject, routeToReactElement } from 'core/routing/route-utils'
import { cloneElement } from 'react'
import CompleteSetup from '../pages/complete-setup'
import ConfigureCluster from '../pages/configure-project'
import CreateProject from '../pages/create-project'
import DeleteProject from '../pages/delete-project'
import ProjectsList from '../pages/list-projects'
import SetupCluster from '../pages/setup-cluster'

export function renderRoute(route: RouteObject) {
  const element = routeToReactElement(route)

  return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
}

export const routes = {
  listProjects: '/',
  createProject: `/project/new/create`,
  deleteProject: `/project/new/delete`,
  setupCluster: `/project/new/setup`,
  configureCluster: `/project/new/configure`,
  completeCluster: `/project/new/complete`,
}

export const allRoutes: RouteObject[] = [
  Route(routes.listProjects, <ProjectsList />, 'Projects'),
  Route(routes.createProject, <CreateProject />, 'Create'),
  Route(routes.setupCluster, <SetupCluster />, 'Setup'),
  Route(routes.configureCluster, <ConfigureCluster />, 'Configure'),
  Route(routes.deleteProject, <DeleteProject />, 'Delete'),
  Route(routes.completeCluster, <CompleteSetup />, 'Complete'),
  Route('*', <NotFound hideHomeNav />, 'Not Found'),
]
