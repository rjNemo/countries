import { Route, Switch } from "react-router-dom";
import { Detail } from "./containers/detail";
import { Home } from "./containers/home";

type RouteConfig = {
  path: string;
  component: ({ ...props }: any) => JSX.Element;
  exact?: boolean;
};

export default function Router() {
  const routes: RouteConfig[] = [
    {
      path: "/",
      component: Home,
      exact: true,
    },
    {
      path: "/:name",
      component: Detail,
      exact: true,
    },
    // {
    //   path: '*',
    //   component: NotFoundPage
    // }
  ];

  return (
    <Switch>
      {routes.map(({ exact, path, component: Component }) => (
        <Route key={path} exact={!!exact} path={path}>
          <Component />
        </Route>
      ))}
    </Switch>
  );
}
