import nextra from 'nextra'
 
// Set up Nextra with its configuration
const withNextra = nextra({
  // ... Add Nextra-specific options here
  // https://nextra.site/api/nextraconfig
  staticImage: true,
})

const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages'
 
// Export the final Next.js config with Nextra included
export default withNextra({
  // ... Add regular Next.js options here
  ...(isGitHubPages
    ? {
      // Static Export -> see https://nextjs.org/docs/app/getting-started/deploying#static-export
      basePath: process.env.PAGES_BASE_PATH,
      assetPrefix: 'https://michabirklbauer.github.io/pyXLMS-docs',
      images: { unoptimized: true },
      output: 'export',
      distDir: 'out',
      }
    : {}
  ),
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? process.env.PAGES_BASE_PATH : '',
  }
})
