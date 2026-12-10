import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { PORTFOLIO, TimelineEntry } from '../../data/portfolio.model';
import { CardService } from '../../core/card.service';
import { PillComponent } from '../../shared/pill/pill.component';

interface CardLink { label: string; url: string; display: string; }

@Component({
  selector: 'app-id-card',
  standalone: true,
  imports: [PillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './id-card.component.html'
})
export class IdCardComponent implements OnInit, OnDestroy {
  @ViewChild('dialog', { static: true }) dialogRef!: ElementRef<HTMLDialogElement>;

  readonly profile = PORTFOLIO.profile;
  readonly label = PORTFOLIO.card.label;
  readonly skills = PORTFOLIO.card.skills;
  readonly projects = PORTFOLIO.card.projects.join(' · ');
  readonly timeline: TimelineEntry[] = [...PORTFOLIO.timeline].reverse();
  readonly email = PORTFOLIO.links.email;
  readonly resumeUrl = PORTFOLIO.links.resume.url;
  readonly contactLinks: CardLink[];
  readonly sectionLabel = 'mb-2 mt-4 font-mono text-[10.5px] uppercase tracking-[.1em] text-muted';
  readonly firstLabel = 'mb-2 font-mono text-[10.5px] uppercase tracking-[.1em] text-muted';

  flipped = false;
  private sub?: Subscription;

  constructor(private card: CardService, private cdr: ChangeDetectorRef) {
    const l = PORTFOLIO.links;
    this.contactLinks = [l.github, l.linkedin]
      .filter((link): link is { label: string; url: string } => !!link.url)
      .map(link => ({ label: link.label, url: link.url, display: link.url.replace(/^https?:\/\/(www\.)?/, '') }));
  }

  ngOnInit(): void {
    this.sub = this.card.open$.subscribe(open => {
      const dialog = this.dialogRef.nativeElement;
      if (open && !dialog.open) {
        this.flipped = false;
        this.cdr.markForCheck();
        dialog.showModal();
      } else if (!open && dialog.open) {
        dialog.close();
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  close(): void {
    this.card.close();
  }

  onClose(): void {
    if (this.card.open$.value) {
      this.card.close();
    }
  }

  onDialogClick(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      this.close();
    }
  }

  saveContact(): void {
    const name = this.profile.name.trim();
    const parts = name.split(/\s+/);
    const last = parts.length > 1 ? parts[parts.length - 1] : '';
    const first = parts.length > 1 ? parts.slice(0, -1).join(' ') : name;
    const title = this.profile.role.split('·')[0].trim();
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${last};${first};;;`,
      `FN:${name}`,
      `TITLE:${title}`,
      `EMAIL;TYPE=INTERNET:${this.email}`,
      ...this.contactLinks.map(link => `URL:${link.url}`),
      `ADR;TYPE=WORK:;;;${this.profile.city};;;`,
      'END:VCARD'
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g, '-')}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
