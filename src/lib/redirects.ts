export type AppRedirect = {
  source: string;
  destination: string;
  permanent: boolean;
};

/**
 * Future 301/302 redirects. Consumed by next.config.ts redirects().
 * When a public URL changes, add a permanent redirect here.
 */
export const appRedirects: AppRedirect[] = [
  // e.g. { source: "/old-path", destination: "/new-path", permanent: true },
];
