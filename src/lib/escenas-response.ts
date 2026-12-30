import { getProfile } from './escenas-profiles.mjs';

const failures = new Map<string, number>();
export async function profileResponse(provider: 'steam' | 'github') {
  const headers = {
    'Content-Type':'application/json; charset=utf-8',
    'Cross-Origin-Resource-Policy':'same-origin',
    'X-Content-Type-Options':'nosniff',
  };
  const unavailable = () => Response.json({}, {status:503, headers:{
    ...headers, 'Cache-Control':'no-store', 'Retry-After':'30',
  }});
  if ((failures.get(provider) ?? 0) > Date.now()) return unavailable();
  try {
    const data = await getProfile(provider);
    failures.delete(provider);
    return Response.json(data, {headers:{
      ...headers, 'Cache-Control':'public, max-age=0, s-maxage=30, must-revalidate',
    }});
  } catch {
    failures.set(provider, Date.now()+30000);
    return unavailable();
  }
}
