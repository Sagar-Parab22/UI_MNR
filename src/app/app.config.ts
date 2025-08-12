import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { AngularSvgIconModule } from "angular-svg-icon";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";

import { provideNzIcons } from "ng-zorro-antd/icon";
import { en_US, provideNzI18n } from "ng-zorro-antd/i18n";
import { IconDefinition } from "@ant-design/icons-angular";
import * as AllIcons from "@ant-design/icons-angular/icons";
import { baseUrlInterceptor } from "./core/interceptors/base-url.interceptor";
import { loaderInterceptor } from "./core/interceptors/loader.interceptor";
import { authInterceptor } from "./core/interceptors/auth.interceptor";
import { encryptHeaderInterceptor } from "./core/interceptors/encryptHeader.interceptor";

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition;
};
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(
  (key) => antDesignIcons[key]
);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([baseUrlInterceptor, loaderInterceptor, authInterceptor])
    ),
    importProvidersFrom(AngularSvgIconModule.forRoot()),
    provideAnimationsAsync(),
    provideNzIcons(icons),
    provideNzI18n(en_US),
  ],
};
