import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async tarefaCriada(para: string, titulo: string): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      this.logger.warn('RESEND_API_KEY não configurada; e-mail não enviado.');
      return;
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.MAIL_FROM || 'Tarefas <onboarding@resend.dev>',
      to: para,
      subject: 'Nova tarefa criada',
      html: `<p>Sua tarefa <b>${escapeHtml(titulo)}</b> foi criada.</p>`,
    });

    if (error) {
      throw new Error(error.message);
    }
  }
}
