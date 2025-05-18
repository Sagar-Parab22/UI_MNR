// logger.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  private readonly browserInfo: string;
  private readonly userAgent: string;
  private readonly screenResolution: string;

  constructor() {
    this.userAgent = navigator.userAgent;
    this.browserInfo = this.getBrowserInfo();
    this.screenResolution = `${window.screen.width}x${window.screen.height}`;
  }

  private getBrowserInfo(): string {
    const ua = this.userAgent;
    const match = ua.match(/(firefox|msie|trident|chrome|safari|edg|opera)[\/\s]?([\d.]+)/i) || [];
    return `${match[1] || 'unknown'} ${match[2] || ''}`;
  }

  // private async getIpAddress(): Promise<string> {
  //   try {
  //     const response = await fetch('https://api.ipify.org?format=json');
  //     const data = await response.json();
  //     return data.ip;
  //   } catch {
  //     return 'IP not available';
  //   }
  // }

  private ipCache: string ;

private async getIpAddress(): Promise<string> {
  if (this.ipCache) return this.ipCache;
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    this.ipCache = data.ip;
    return this.ipCache;
  } catch {
    return 'IP not available';
  }
}
  

  private async enrichLog(level: string, message: string, className?: string, methodName?: string, error?: any) {
    const ip = await this.getIpAddress();
    const time = new Date().toISOString();
    const context = `[${level.toUpperCase()}] [${time}] [${className || 'UnknownClass'}::${methodName || 'UnknownMethod'}]`;
    const env = `[Browser: ${this.browserInfo}] [UserAgent: ${this.userAgent}] [Resolution: ${this.screenResolution}] [IP: ${ip}]`;
    
    return `${context} ${message}\n${env}`;
  }

  info(message: string, className?: string, methodName?: string): void {
    this.enrichLog('info', message, className, methodName).then(fullMsg =>
      console.info(fullMsg)
    );
  }

  error(message: string, error?: any, className?: string, methodName?: string): void {
    this.enrichLog('error', message, className, methodName, error).then(fullMsg => {
      if (error) {
        console.error(fullMsg, error);
      } else {
        console.error(fullMsg);
      }
    });
  }
}
