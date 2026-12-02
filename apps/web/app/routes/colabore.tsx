import { redirect } from "react-router";

import type { Route } from "./+types/colabore";

/** The 2026 navigation publishes donations under “Apoie”. */
export function loader(_: Route.LoaderArgs) {
  return redirect("/apoie", { status: 301 });
}
