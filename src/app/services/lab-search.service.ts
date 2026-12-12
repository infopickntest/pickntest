import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface LabSearch {
  city: string;
  test: string;
  keyword: string;
  material: string;
}
@Injectable({
  providedIn: 'root'
})
export class LabSearchService {

  private searchSubject = new BehaviorSubject<LabSearch>({
    city: 'Nagpur',
    test: 'All construction tests',
    keyword: '',
    material: ''
  });

  search$ = this.searchSubject.asObservable();

  updateSearch(search: LabSearch): void {
    this.searchSubject.next(search);
  }
  constructor() { }
}
