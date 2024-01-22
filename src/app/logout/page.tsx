import { cookies } from 'next/headers';
function deleteCookies() {
  const cookieStore = cookies();
  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });
}
export const dynamic = 'force-dynamic';
export default async function LogoutPage() {
  deleteCookies();
  return <div>Logging out...</div>;
}
