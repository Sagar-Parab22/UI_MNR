import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  private readonly LEVELS = {
    info: 'INFO',
    warn: 'WARN',
    error: 'ERROR'
  };

  // Regex to extract method and file info from stack trace line
  private readonly stackLineRegex = /at\s+([^\s]+)\s+\(([^:]+):(\d+):(\d+)\)/;

  private getCallerInfo(): { method: string; file: string } {
    const err = new Error();
    const stack = err.stack?.split('\n');

    if (!stack || stack.length < 3) return { method: 'unknown', file: 'unknown' };

    // Skip the first couple of lines to ignore LoggerService frames
    for (let i = 2; i < stack.length; i++) {
      const line = stack[i];
      if (!line.includes('logger.service')) {
        const match = this.stackLineRegex.exec(line);
        if (match) {
          const [, methodFull, filePath] = match;
          // Clean method name, remove Object. prefix if exists
          const method = methodFull.replace('Object.', '');
          // Extract file name from full path
          const file = filePath.substring(filePath.lastIndexOf('/') + 1).replace('.ts', '');
          return { method, file };
        }
      }
    }

    return { method: 'unknown', file: 'unknown' };
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private log(
    level: keyof typeof this.LEVELS,
    message: string,
    error?: any
  ): void {
    const { method, file } = this.getCallerInfo();
    const ts = this.getTimestamp();
    const levelStr = this.LEVELS[level];

    const logLine = `${ts} | ${levelStr} | ${file}.${method} | ${message}`;

    switch (level) {
      case 'info':
        console.info(logLine);
        break;
      case 'warn':
        console.warn(logLine);
        break;
      case 'error':
        console.error(logLine);
        if (error) {
          if (typeof error === 'string') {
            console.error(error);
          } else if (error.stack) {
            console.error(error.stack);
          } else {
            try {
              console.error(JSON.stringify(error));
            } catch {
              console.error('Unknown error object');
            }
          }
        }
        break;
    }
  }

  info(msg: string): void {
    this.log('info', msg);
  }

  warn(msg: string): void {
    this.log('warn', msg);
  }

  error(msg: string, err?: any): void {
    this.log('error', msg, err);
  }
}
