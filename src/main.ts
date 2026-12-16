import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { mockApiInterceptor } from './mockdata/interceptors/mock-api.interceptor';

bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(withInterceptors([mockApiInterceptor]))]
}).catch((error: unknown) => console.error(error));
