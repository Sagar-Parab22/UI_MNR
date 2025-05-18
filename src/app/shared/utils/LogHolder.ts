// import { Injector } from '@angular/core';
// import { LoggerService } from '../service/logger.service';

// export abstract class LoggerHolder {
//   private _logger: LoggerService | null = null;

//   protected get logger(): LoggerService | null {
//     if (this._logger) return this._logger;

//     try {
//       const injector: Injector = (this as any).injector || (window as any).ng?.getInjector(this);
//       this._logger = injector?.get?.(LoggerService, null) || null;
//     } catch {
//       this._logger = null;
//     }

//     if (!this._logger) {
//       console.warn('LoggerService not found in Angular injector!');
//     }
//     return this._logger;
//   }
// }
