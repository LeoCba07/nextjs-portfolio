import { profileResponse } from '@/lib/escenas-response';

export const dynamic = 'force-dynamic';
export function GET() {
  return profileResponse('github');
}
