import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <p className="text-sm text-muted">Missing page</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight">That record is not in Paworio.</h1>
      <a className="mt-6 inline-flex h-11 items-center text-primary underline" href="/explore">
        Back to the directory
      </a>
    </main>
  );
}

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
    defaultNotFoundComponent: NotFound,
  });
}