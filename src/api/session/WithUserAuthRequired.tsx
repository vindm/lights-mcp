import { redirect } from 'next/navigation';
import { getUserData } from '#/src/api/session/user';

export const WithUserAuthRequired = (Component: any) => async (props: any) => {
  try {
    await getUserData();
  } catch (error) {
    console.error('User is not signed up. Redirecting to login page...');
    return redirect('/login');
  }

  return <Component {...props} />;
};
