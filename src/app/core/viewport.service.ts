import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ViewportService {
  private readonly query = matchMedia('(min-width: 768px)');
  readonly isDesktop$ = new BehaviorSubject<boolean>(this.query.matches);

  constructor() {
    this.query.addEventListener('change', e => this.isDesktop$.next(e.matches));
  }

  get isDesktop(): boolean {
    return this.isDesktop$.value;
  }
}
