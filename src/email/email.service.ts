import { Injectable } from '@nestjs/common';
import { createTransport, Transporter } from 'nodemailer';

const QQ_MAIL_ADDRESS = '790707712@qq.com';
const QQ_MAIL_CODE = 'puusomuyggepbeda';

@Injectable()
export class EmailService {
  transporter: Transporter;
  constructor() {
    this.transporter = createTransport({
      host: 'smtp.qq.com',
      port: 587,
      secure: false,
      auth: {
        user: QQ_MAIL_ADDRESS,
        pass: QQ_MAIL_CODE,
      },
    });
  }
  async sendMail({ to, subject, html }) {
    await this.transporter.sendMail({
      from: {
        name: 'Cyran',
        address: QQ_MAIL_ADDRESS,
      },
      to,
      subject,
      html,
    });
  }
}
