// getreditus.com is our referral partner
// this file is used to type the getreditus.com script

interface Window {
  gr: (action: string, params: any) => void;
  referralWidget: {
    show: () => void;
  };
}
