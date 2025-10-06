import {Component} from '@angular/core';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {INavigation} from '../../../utils/models';

@Component({
  selector: 'app-shared-bar-actions',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './shared-bar-actions.html',
  styleUrl: './shared-bar-actions.scss'
})
export class SharedBarActions {

  get routes(): INavigation[] {
    return [{
      enabled: true,
      icon: 'graduationCap',
      title: 'Action 1',
      url: '',
    }, {
      enabled: false,
      icon: 'MemoryStick',
      title: 'Action 2',
      url: '',
    }, {
      enabled: false,
      icon: 'HatGlasses',
      title: 'Action 3',
      url: '',
    }]
  }

  onActionClick() {
    console.log('An action was clicked')
  }

}
