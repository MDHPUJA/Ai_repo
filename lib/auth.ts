import { NextRequest } from 'next/server';

export function isAdminRequest(request: NextRequest) {
  const configuredToken = process.env.ADMIN_DASHBOARD_TOKEN;
  const providedToken = request.headers.get('x-admin-token') || request.nextUrl.searchParams.get('token');

  return Boolean(configuredToken && providedToken && configuredToken === providedToken);
}
