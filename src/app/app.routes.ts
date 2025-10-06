import {Route} from '@angular/router';
import {FeatureItem1Container} from './features/feature-1/feature-item-1-container/feature-item-1-container';
import {FeatureItem2Container} from './features/feature-2/feature-item-2-container/feature-item-2-container';
import {FeatureItem3Container} from './features/feature-3/feature-item-3-container/feature-item-3-container';
import {FeatureItem4Container} from './features/feature-4/feature-item-4-container/feature-item-4-container';
import {FeatureItem5Container} from './features/feature-5/feature-item-5-container/feature-item-5-container';
import {PageNotFound} from './shared/components/page-not-found/page-not-found';

export const routes: Route[] = [
  {path: '', redirectTo: 'feature-item-1', pathMatch: 'full'},
  {
    path: 'feature-item-1',
    component: FeatureItem1Container,
    title: 'Agrigistics - Item 1',
    data: {desc: 'Item 1', enabled: true, icon: 'house'}
  },
  {
    path: 'feature-item-2',
    component: FeatureItem2Container,
    title: 'Agrigistics - Item 2',
    data: {desc: 'Item 2', enabled: false, icon: 'wheat'}
  },
  {
    path: 'feature-item-3',
    component: FeatureItem3Container,
    title: 'Agrigistics - Item 3',
    data: {desc: 'Item 3', enabled: false, icon: 'apple'}
  },
  {
    path: 'feature-item-4',
    component: FeatureItem4Container,
    title: 'Agrigistics - Item 4',
    data: {desc: 'Item 4', enabled: false, icon: 'sprout'}
  },
  {
    path: 'feature-item-5',
    component: FeatureItem5Container,
    title: 'Agrigistics - Item 5',
    data: {desc: 'Item 5', enabled: false, icon: 'tractor'}
  },
  {
    path: 'feature-item-6',
    component: FeatureItem5Container,
    title: 'Agrigistics - Item 6',
    data: {desc: 'Item 6', enabled: false, icon: 'ban'}
  },
  {path: '**', component: PageNotFound}

];
