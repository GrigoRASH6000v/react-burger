import dayjs from 'dayjs';

export const formatRelativeDate = (date: string): string => {
  const dateDays = dayjs(date);
  const now = dayjs();
  const diffDays = now.diff(dateDays, 'day');

  if (diffDays === 0) {
    return `Сегодня, ${dateDays.format('HH:mm')}`;
  } else if (diffDays === 1) {
    return `Вчера, ${dateDays.format('HH:mm')}`;
  } else if (diffDays < 7) {
    return `${diffDays} дня назад, ${dateDays.format('HH:mm')}`;
  } else {
    return dateDays.format('DD.MM.YYYY, HH:mm');
  }
};
