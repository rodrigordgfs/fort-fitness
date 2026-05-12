import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";

import appCss from "../styles.css?url";
import faviconUrl from "@/assets/logo.png";
import { ROOT_FALLBACK_DESCRIPTION, ROOT_FALLBACK_TITLE, getPublicOrigin } from "@/seo/site-config";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <main id="conteudo-principal" className="max-w-md text-center" role="main" lang="pt-BR">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">O endereço pode ter sido alterado ou não existe mais.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </main>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <main id="conteudo-principal" className="max-w-md text-center" role="main" lang="pt-BR">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Não foi possível carregar</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocorreu um erro ao exibir a página. Você pode tentar novamente ou voltar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </main>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const origin = getPublicOrigin();
    const meta = [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: ROOT_FALLBACK_TITLE },
      { name: "description", content: ROOT_FALLBACK_DESCRIPTION },
      { name: "author", content: "Fort Fitness" },
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: ROOT_FALLBACK_TITLE },
      { property: "og:description", content: ROOT_FALLBACK_DESCRIPTION },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: ROOT_FALLBACK_TITLE },
      { name: "twitter:description", content: ROOT_FALLBACK_DESCRIPTION },
    ] as Array<Record<string, unknown>>;
    if (origin) {
      meta.push({ property: "og:url", content: `${origin}/` });
    }
    return {
      meta,
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: faviconUrl, type: "image/png" },
        { rel: "apple-touch-icon", href: faviconUrl },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
