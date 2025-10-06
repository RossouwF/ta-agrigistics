import localeEnZa from '@angular/common/locales/en-ZA';
import { registerLocaleData } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

registerLocaleData(localeEnZa, 'en-ZA');

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
