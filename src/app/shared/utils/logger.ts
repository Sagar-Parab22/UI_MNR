import { isObservable } from "rxjs";
import { tap, catchError } from "rxjs/operators";
import { LoggerService } from "../service/logger.service";

export function LogClass() {
  return function <T extends { new (...args: any[]): any }>(constructor: T) {
    const methodNames = Object.getOwnPropertyNames(
      constructor.prototype
    ).filter(
      (name) =>
        name !== "constructor" &&
        typeof constructor.prototype[name] === "function"
    );

    for (const methodName of methodNames) {
      const originalMethod = constructor.prototype[methodName];

      constructor.prototype[methodName] = function (...args: any[]) {
        const logger: LoggerService = this.logger;
        const className = constructor.name;

        logger?.info?.(`Calling ${methodName}`, className, methodName);

        try {
          const result = originalMethod.apply(this, args);

          if (isObservable(result)) {
            return result.pipe(
              tap({
                error: (err) =>
                  logger?.error?.(
                    `RxJS error in ${methodName}`,
                    err,
                    className,
                    methodName
                  ),
              }),
              catchError((err) => {
                throw err;
              })
            );
          }

          if (result instanceof Promise) {
            return result.catch((err: any) => {
              logger?.error?.(
                `Promise error in ${methodName}`,
                err,
                className,
                methodName
              );
              throw err;
            });
          }

          return result;
        } catch (err) {
          logger?.error?.(
            `Sync error in ${methodName}`,
            err,
            className,
            methodName
          );
          throw err;
        }
      };
    }

    return constructor;
  };
}
