import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  private formatTimestamp(date: Date): string {
    return date.toISOString(); // ISO string is efficient & standardized
  }

  private formatMessage(level: string, message: string, className?: string, methodName?: string): string {
    const timestamp = this.formatTimestamp(new Date());
    const location = className ? `${className}${methodName ? '.' + methodName : ''}` : '';
    return `${timestamp} | ${level.toUpperCase()} | ${location} | ${message}`;
  }

  info(message: string, className?: string, methodName?: string): void {
    const msg = this.formatMessage('info', message, className, methodName);
    console.info(msg);
  }

  error(message: string, error?: any, className?: string, methodName?: string): void {
    debugger
    const msg = this.formatMessage('error', message, className, methodName);
    if (error) {
      console.error(msg, error);
    } else {
      console.error(msg);
    }
  }
}
