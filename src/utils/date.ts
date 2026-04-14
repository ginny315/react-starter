import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

dayjs.locale('zh-cn');

export const formatDate = (timestamp: number | string): string => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss');
};

export default dayjs;
