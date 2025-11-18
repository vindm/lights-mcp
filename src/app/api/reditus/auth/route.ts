import { SignJWT } from 'jose';
import { NextResponse } from 'next/server';
import { config } from '#/src/config';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { fetchSessionUser } from '#/src/libs/session/user/fetchSessionUser';
import { fetchSessionWorkspace } from '#/src/libs/session/workspace/fetchSessionWorkspace';

export async function GET() {
  try {
    const queryClient = getQueryClient();

    const userInfo = await fetchSessionUser(queryClient);
    const { data: workspace } = await fetchSessionWorkspace(queryClient);

    if (!userInfo || !workspace) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = userInfo.user;

    const secretKey = new TextEncoder().encode(config.reditusProductSecret);
    const token = await new SignJWT({
      ProductId: config.reditusProductId,
      UserId: user.id,
      iat: Math.floor(Date.now() / 1000)
    })
      .setProtectedHeader({ alg: 'HS512', typ: 'JWT' })
      .sign(secretKey);

    const payload = {
      email: user.email,
      first_name: user.firstName,
      last_name: user.lastName,
      company_id: workspace.id,
      company_name: workspace.name
    };

    return NextResponse.json({ authToken: token, payload });
  } catch (error) {
    console.error('Error generating Reditus auth token:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
