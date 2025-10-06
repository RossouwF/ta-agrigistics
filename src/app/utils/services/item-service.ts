import {inject, Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {IItem} from '../models';
import data from '../../utils/mock/data.json';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private readonly http = inject(HttpClient)

  loadMock(): Observable<IItem[]> {
    return of(data as unknown as IItem[]);

  }

  loadFromURL(url: string): Observable<IItem[]> {
    return this.http.get<IItem[]>(url)
  }

}
