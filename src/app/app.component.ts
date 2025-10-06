import {Component, inject, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Store} from '@ngrx/store';
import {ItemActions} from './utils/store/item.actions';
import {SharedBarNavigation} from './shared/components/shared-bar-navigation/shared-bar-navigation';
import {SharedBarActions} from './shared/components/shared-bar-actions/shared-bar-actions';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SharedBarActions,
    SharedBarNavigation
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  private store = inject(Store);

  ngOnInit() {
    this.store.dispatch(ItemActions.load());
  }
}
