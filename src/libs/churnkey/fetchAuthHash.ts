export const fetchAuthHash = async (customerId: string): Promise<string | undefined> => {
  if (typeof window === 'undefined') {
    return;
  }

  const authHash = await fetch('/api/churnkey', {
    method: 'POST',
    body: JSON.stringify({ customerId })
  })
    .then((res) => res.json())
    .then((data) => data.userHash);

  return authHash;
};
