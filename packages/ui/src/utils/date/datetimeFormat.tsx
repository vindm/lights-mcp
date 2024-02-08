'use client';
const DAY_IN_MS = 1000 * 60 * 60 * 24;

// Difference in whole days (i.e. yesterday, today, tomorrow => 1, 0, -1)
const dateDiffInDays = (a: Date, b: Date) => {
  // Discard the time and time-zone information.
  const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

  return Math.floor((utc2 - utc1) / DAY_IN_MS);
};

export const processDateTime = (date: string) => {
  const today = new Date();
  const targetDate = new Date(date);

  const time = getTime(targetDate);

  let formattedDateTime = `${targetDate.toDateString()} ${time}`;

  const ONE_WEEK = DAY_IN_MS * 7;

  if (today.getTime() - targetDate.getTime() < ONE_WEEK) {
    const diffDays = dateDiffInDays(targetDate, today);

    if (today.getDate() === targetDate.getDate()) {
      formattedDateTime = `Today ${time}`;
    } else if (diffDays === 1) {
      formattedDateTime = `Yesterday ${time}`;
    } else if (diffDays === -1) {
      formattedDateTime = `Tomorrow ${time}`;
    } else if (diffDays > 1 && diffDays < 7) {
      const weekDay = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(targetDate);

      formattedDateTime = `${weekDay} ${time}`;
    }
  }

  return formattedDateTime;
};

const getTime = (dateTime: Date) => {
  const time = dateTime.toLocaleTimeString('en-US', {
    hour12: false,
    hour: 'numeric',
    minute: 'numeric'
  });

  return time;
};
