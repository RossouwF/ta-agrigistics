import {Component, Input} from '@angular/core';
import {IOverviewLine} from '../../../utils/models';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {CurrencyZARSpacePipe} from '../../../utils/pipes/currency-space-pipe';

@Component({
  selector: 'app-overview',
  imports: [
    LucideAngularModule,
    CurrencyZARSpacePipe
  ],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class Overview {

  @Input() overview!: IOverviewLine[];

}
