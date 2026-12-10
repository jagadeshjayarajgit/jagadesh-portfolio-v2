import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly message$ = new BehaviorSubject<string | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  show(text: string, ms = 1700): void {
    clearTimeout(this.timer);
    this.message$.next(text);
    this.timer = setTimeout(() => this.message$.next(null), ms);
  }
}
