import { Injectable } from '@angular/core';
import { from, Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';
import { toString } from 'qrcode';
import { PORTFOLIO } from '../data/portfolio.model';

@Injectable({ providedIn: 'root' })
export class QrService {
  readonly url = PORTFOLIO.profile.siteUrl || null;
  readonly src$: Observable<string | null>;

  constructor() {
    this.src$ = this.url
      ? from(toString(this.url, {
          type: 'svg',
          margin: 0,
          errorCorrectionLevel: 'M',
          color: { dark: '#1f2433', light: '#ffffff' }
        })).pipe(
          map(svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)),
          catchError(() => of(null)),
          shareReplay(1)
        )
      : of(null);
  }
}
