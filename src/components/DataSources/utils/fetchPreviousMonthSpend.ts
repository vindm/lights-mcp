import { getPreviousMonthDateRange } from './getPreviousMonthDateRange';

export const fetchPreviousMonthSpend = async (accountId: string): Promise<number> => {
  const { since, until } = getPreviousMonthDateRange();

  return new Promise((resolve, reject) => {
    FB.api(
      `act_${accountId}/insights?time_range={"since":"${since}","until":"${until}"}&fields=spend&level=account`,
      (response: any) => {
        if (response.error) {
          console.error(response.error);
          reject(response.error);
        } else {
          const spend = response?.data?.[0]?.spend;

          resolve(spend ? Number(response?.data?.[0]?.spend) : 0);
        }
      }
    );
  });
};
