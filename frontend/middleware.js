// Pickleball Settings has moved to Pickleball Effect.
// Every request on this domain is permanently (301) redirected to the new page.
// The previous middleware (crawler OG previews for /setup/*) is in git history.

const NEW_HOME = 'https://pickleballeffect.com/pro-setups/';

export const config = {
  matcher: '/:path*',
};

export default function middleware() {
  return Response.redirect(NEW_HOME, 301);
}
