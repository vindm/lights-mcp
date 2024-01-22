import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
function deleteCookies() {
  const cookieStore = cookies();
  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });
  redirect('/login');
}
export const dynamic = 'force-dynamic';
export default async function LogoutPage() {
  deleteCookies();
  return <div>Logging out...</div>;
}
