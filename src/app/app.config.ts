import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
, LOCALE_ID } from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import {provideState, provideStore} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {provideStoreDevtools} from '@ngrx/store-devtools';
import {itemFeature} from './utils/store/item.reducer';
import {ItemEffects} from './utils/store/item.effects';
import {
  Apple,
  AArrowDown,
  AArrowUp,
  ArrowLeft,
  ArrowRight,
  Ban,
  Banknote,
  CircleAlert,
  GraduationCap,
  HatGlasses,
  House,
  Landmark,
  MemoryStick,
  Search,
  Sprout,
  SquareSigma,
  ReceiptText,
  Tractor,
  TrendingUp,
  TrendingDown,
  Wheat
} from 'lucide-angular';
import {LucideAngularModule} from 'lucide-angular/src/icons';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(
      LucideAngularModule.pick({
        Apple,
        AArrowDown,
        AArrowUp,
        ArrowLeft,
        ArrowRight,
        Ban,
        Banknote,
        CircleAlert,
        GraduationCap,
        HatGlasses,
        House,
        Landmark,
        MemoryStick,
        ReceiptText,
        Search,
        Sprout,
        SquareSigma,
        Tractor,
        TrendingUp,
        TrendingDown,
        Wheat
      })
    ),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes),
    provideStore(),
    provideState(itemFeature),
    provideEffects(ItemEffects),
    provideStoreDevtools(),
    { provide: LOCALE_ID, useValue: 'en-ZA' },
    provideZonelessChangeDetection()
  ]
}

