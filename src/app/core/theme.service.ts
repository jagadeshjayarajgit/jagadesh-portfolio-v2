import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme$ = new BehaviorSubject<Theme>(
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  get theme(): Theme {
    return this.theme$.value;
  }

  set(t: Theme): void {
    this.theme$.next(t);
    document.documentElement.setAttribute('data-theme', t);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#0e1014' : '#ffffff');
    try { localStorage.setItem('pf-theme', t); } catch {}
  }

  toggle(): void {
    this.set(this.theme === 'dark' ? 'light' : 'dark');
  }
}
