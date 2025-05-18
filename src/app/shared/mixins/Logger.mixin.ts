import { Injector } from "@angular/core";
import { LoggerService } from "../service/logger.service";
import { ILoggerHolder } from "../interfaces/Logger.interface";

export function LoggerHolderMixin<T extends new (...args: any[]) => {}>(Base: T) {
    return class extends Base implements ILoggerHolder {
      private _logger: LoggerService | null = null;
  
      public get logger(): LoggerService | null {
        if (this._logger) return this._logger;
  
        try {
          const injector: Injector = (this as any).injector || (window as any).ng?.getInjector(this);
          this._logger = injector?.get?.(LoggerService, null) || null;
        } catch {
          this._logger = null;
        }
  
        if (!this._logger) {
          console.warn('LoggerService not found in Angular injector!');
        }
  
        return this._logger;
      }
    };
  }
  