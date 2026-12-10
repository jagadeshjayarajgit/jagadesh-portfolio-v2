import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PillColor, PORTFOLIO, RESUME_FILE_NAME } from '../../data/portfolio.model';
import { ClockService } from '../../core/clock.service';
import { CardService } from '../../core/card.service';
import { QrService } from '../../core/qr.service';
import { PillComponent } from '../../shared/pill/pill.component';

interface HeroLink { label: string; url: string; color: PillColor; external: boolean; download?: string; }

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [AsyncPipe, PillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  readonly profile = PORTFOLIO.profile;
  readonly heroLinks: HeroLink[];
  readonly time$;
  readonly qrSrc$;
  flipped = false;

  constructor(clock: ClockService, private card: CardService, qr: QrService) {
    this.time$ = clock.time$;
    this.qrSrc$ = qr.src$;
    const l = PORTFOLIO.links;
    const candidates: { label: string; url: string | null; color: PillColor; external: boolean; download?: string }[] = [
      { label: l.resume.label, url: l.resume.url, color: 'y', external: true, download: RESUME_FILE_NAME },
      { label: l.github.label, url: l.github.url, color: 'b', external: true },
      { label: l.linkedin.label, url: l.linkedin.url, color: 'v', external: true },
      { label: 'Email', url: '#contact', color: 'g', external: false }
    ];
    this.heroLinks = candidates.filter((c): c is HeroLink => !!c.url);
  }

  openCard(): void {
    this.card.open();
  }
}
