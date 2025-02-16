import { redirect } from 'next/navigation';
import { checkUserAuth } from '#/src/api/session/user';

export const WithUserAuthRequired = (Component: any) => async (props: any) => {
  try {
    await checkUserAuth();
  } catch (error) {
    console.error(error);
    return redirect('/login');
  }

  return <Component {...props} />;
};
