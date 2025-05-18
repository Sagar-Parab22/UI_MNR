import { LoggerService } from "../service/logger.service";

export interface ILoggerHolder {
    readonly logger: LoggerService | null;
  }