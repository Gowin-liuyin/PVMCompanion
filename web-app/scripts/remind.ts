import { sendReviewReminder } from '../src/lib/mailer';
import dotenv from 'dotenv';
dotenv.config();

const email = process.env.REMINDER_EMAIL;

if (!email) {
  console.error('请在 .env 中设置 REMINDER_EMAIL');
  process.exit(1);
}

console.log('正在检查复习任务并发送邮件...');
sendReviewReminder(email)
  .then(() => console.log('提醒邮件发送成功！'))
  .catch(err => console.error('发送失败:', err));
