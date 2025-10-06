import {Component, inject} from '@angular/core';
import {routes} from '../../../app.routes';
import {Route, Router} from '@angular/router';
import {LucideAngularModule} from 'lucide-angular/src/icons';
import {INavigation} from '../../../utils/models';

@Component({
  selector: 'app-shared-bar-navigation',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './shared-bar-navigation.html',
  standalone: true,
  styleUrls: ['./shared-bar-navigation.scss']
})
export class SharedBarNavigation {
  private router = inject(Router);
  #routes: Route[] = routes;

  get routes(): INavigation[] {
    return this.#routes.map((r: Route): INavigation => ({
      enabled: r.data?.['enabled'] ?? false,
      icon: r.data?.['icon'] as string ?? 'house',
      title: r.data?.['desc'] as string ?? r.title ?? undefined,
      url: r.path as string,
    })).filter((r: INavigation): boolean => !!r.title);
  }

  onMenuItemClick(route: INavigation) {
    void this.router.navigateByUrl(route.url);
  }

}
