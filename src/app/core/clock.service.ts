import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PORTFOLIO } from '../data/portfolio.model';

@Injectable({ providedIn: 'root' })
export class ClockService {
  private readonly format = new Intl.DateTimeFormat('en-IN', {
    timeZone: PORTFOLIO.profile.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  readonly time$ = new BehaviorSubject<string>(this.now());

  constructor() {
    setInterval(() => this.time$.next(this.now()), 20000);
  }

  private now(): string {
    return this.format.format(new Date()).toUpperCase();
  }
}
