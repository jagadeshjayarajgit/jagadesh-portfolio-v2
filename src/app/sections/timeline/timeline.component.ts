import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PORTFOLIO, TimelineEntry } from '../../data/portfolio.model';
import { ViewportService } from '../../core/viewport.service';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';
import { TimelineTriggerComponent } from './timeline-trigger.component';
import { TimelinePanelComponent } from './timeline-panel.component';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [AsyncPipe, SectionHeadingComponent, TimelineTriggerComponent, TimelinePanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './timeline.component.html'
})
export class TimelineComponent {
  readonly entries: TimelineEntry[] = PORTFOLIO.timeline;
  readonly reversed: TimelineEntry[] = [...PORTFOLIO.timeline].reverse();
  readonly isDesktop$;
  openIds = new Set<string>();
  printing = false;

  constructor(viewport: ViewportService) {
    this.isDesktop$ = viewport.isDesktop$;
    const latest = this.entries[this.entries.length - 1];
    if (latest) {
      this.openIds = new Set([latest.id]);
    }
  }

  get desktopEntry(): TimelineEntry | null {
    for (let i = this.entries.length - 1; i >= 0; i--) {
      if (this.openIds.has(this.entries[i].id)) {
        return this.entries[i];
      }
    }
    return null;
  }

  isOpen(id: string): boolean {
    return this.openIds.has(id);
  }

  toggleMobile(id: string): void {
    const next = new Set(this.openIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.openIds = next;
  }

  toggleDesktop(id: string): void {
    this.openIds = this.desktopEntry?.id === id ? new Set() : new Set([id]);
  }

  onRowKey(event: KeyboardEvent, row: HTMLElement): void {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }
    const buttons = Array.from(row.querySelectorAll<HTMLButtonElement>('[data-timeline-trigger]'));
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1) {
      return;
    }
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    buttons[(index + step + buttons.length) % buttons.length].focus();
  }

  @HostListener('window:beforeprint')
  onBeforePrint(): void {
    this.printing = true;
  }

  @HostListener('window:afterprint')
  onAfterPrint(): void {
    this.printing = false;
  }
}
