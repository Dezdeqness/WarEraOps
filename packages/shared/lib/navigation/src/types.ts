export type RouteMap = Record<string, object | undefined>;

export type RouteName<TRoutes extends RouteMap> = Extract<keyof TRoutes, string>;

export type RouteArguments<
  TRoutes extends RouteMap,
  TRoute extends RouteName<TRoutes>,
> = undefined extends TRoutes[TRoute] ? [params?: TRoutes[TRoute]] : [params: TRoutes[TRoute]];

export type NavigationRoute<TRoutes extends RouteMap> = {
  [TRoute in RouteName<TRoutes>]: {
    name: TRoute;
    params: TRoutes[TRoute];
  };
}[RouteName<TRoutes>];

export interface Navigation<TRoutes extends RouteMap> {
  navigate<TRoute extends RouteName<TRoutes>>(
    route: TRoute,
    ...args: RouteArguments<TRoutes, TRoute>
  ): void;

  replace<TRoute extends RouteName<TRoutes>>(
    route: TRoute,
    ...args: RouteArguments<TRoutes, TRoute>
  ): void;

  back(): void;

  canGoBack(): boolean;
}
