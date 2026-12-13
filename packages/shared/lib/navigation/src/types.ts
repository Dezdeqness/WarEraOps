import type { ComponentType } from "react";

export type RouteMap = Record<string, object | undefined>;

export type RouteName<TRoutes extends RouteMap> = Extract<keyof TRoutes, string>;

export type RouteArguments<
  TRoutes extends RouteMap,
  TRoute extends RouteName<TRoutes>,
> = undefined extends TRoutes[TRoute] ? [params?: TRoutes[TRoute]] : [params: TRoutes[TRoute]];

export type NavigationArguments<TRoutes extends RouteMap> = {
  [TRoute in RouteName<TRoutes>]: [route: TRoute, ...args: RouteArguments<TRoutes, TRoute>];
}[RouteName<TRoutes>];

export type NavigationRoute<TRoutes extends RouteMap> = {
  [TRoute in RouteName<TRoutes>]: undefined extends TRoutes[TRoute]
    ? { name: TRoute; params?: TRoutes[TRoute] }
    : { name: TRoute; params: TRoutes[TRoute] };
}[RouteName<TRoutes>];

export interface Navigation<TRoutes extends RouteMap> {
  navigate(...args: NavigationArguments<TRoutes>): void;

  replace(...args: NavigationArguments<TRoutes>): void;

  back(): void;

  canGoBack(): boolean;
}

export interface RouteDefinition {
  path: string;
  title?: string;
  component: ComponentType;
}

export type RouteDefinitions<TRoutes extends RouteMap> = Record<
  RouteName<TRoutes>,
  RouteDefinition
>;
