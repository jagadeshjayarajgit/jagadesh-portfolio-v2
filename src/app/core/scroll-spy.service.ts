import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PORTFOLIO } from '../data/portfolio.model';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  readonly progress$ = new BehaviorSubject<number>(0);
  readonly activeId$ = new BehaviorSubject<string>(PORTFOLIO.nav[0]?.id ?? '');
  readonly scrolledFar$ = new BehaviorSubject<boolean>(false);

  private readonly ids = PORTFOLIO.nav.map(n => n.id);
  private frame = 0;

  constructor(private zone: NgZone) {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', () => this.schedule(), { passive: true });
      window.addEventListener('resize', () => this.schedule(), { passive: true });
      window.addEventListener('load', () => this.schedule());
    });
    this.schedule();
  }

  private schedule(): void {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  }

  private update(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    let active = this.ids[0] ?? '';
    if (max > 0 && y >= max - 4) {
      active = this.ids[this.ids.length - 1] ?? active;
    } else {
      const limit = window.innerHeight * 0.35;
      for (const id of this.ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= limit) {
          active = id;
        }
      }
    }

    const far = y > 500;
    this.zone.run(() => {
      this.progress$.next(progress);
      if (active !== this.activeId$.value) {
        this.activeId$.next(active);
      }
      if (far !== this.scrolledFar$.value) {
        this.scrolledFar$.next(far);
      }
    });
  }
}
