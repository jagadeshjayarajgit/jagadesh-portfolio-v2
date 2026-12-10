import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CardService {
  readonly open$ = new BehaviorSubject<boolean>(false);

  open(): void {
    this.open$.next(true);
  }

  close(): void {
    this.open$.next(false);
  }
}
