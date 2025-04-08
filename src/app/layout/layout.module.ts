import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { importProvidersFrom, NgModule } from '@angular/core';
import { LayoutComponent } from './layout.component';
import { FormsModule } from '@angular/forms';

@NgModule({ imports: [], providers: [provideHttpClient(withInterceptorsFromDi()),importProvidersFrom(FormsModule)] })
export class LayoutModule {}
