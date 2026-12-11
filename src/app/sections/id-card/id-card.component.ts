import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { toCanvas } from 'html-to-image';
import { PORTFOLIO, RESUME_FILE_NAME, TimelineEntry } from '../../data/portfolio.model';
import { CardService } from '../../core/card.service';
import { QrService } from '../../core/qr.service';
import { ToastService } from '../../core/toast.service';
import { PillComponent } from '../../shared/pill/pill.component';

interface CardLink { label: string; url: string; display: string; }

@Component({
  selector: 'app-id-card',
  standalone: true,
  imports: [AsyncPipe, PillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './id-card.component.html'
})
export class IdCardComponent implements OnInit, OnDestroy {
  @ViewChild('dialog', { static: true }) dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('front', { static: true }) frontRef!: ElementRef<HTMLElement>;
  @ViewChild('back', { static: true }) backRef!: ElementRef<HTMLElement>;

  readonly profile = PORTFOLIO.profile;
  readonly label = PORTFOLIO.card.label;
  readonly skills = PORTFOLIO.card.skills;
  readonly projects = PORTFOLIO.card.projects.join(' · ');
  readonly timeline: TimelineEntry[] = [...PORTFOLIO.timeline].reverse();
  readonly email = PORTFOLIO.links.email;
  readonly resumeUrl = PORTFOLIO.links.resume.url;
  readonly resumeFileName = RESUME_FILE_NAME;
  readonly contactLinks: CardLink[];
  readonly sectionLabel = 'mb-2 mt-4 font-mono text-[10.5px] uppercase tracking-[.1em] text-muted';
  readonly firstLabel = 'mb-2 font-mono text-[10.5px] uppercase tracking-[.1em] text-muted';

  readonly qrSrc$;
  flipped = false;
  saving = false;
  private sub?: Subscription;

  constructor(private card: CardService, private cdr: ChangeDetectorRef, private toast: ToastService, qr: QrService) {
    this.qrSrc$ = qr.src$;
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

  private async captureFace(face: HTMLElement, options: Parameters<typeof toCanvas>[1]): Promise<HTMLCanvasElement> {
    const stage = document.createElement('div');
    stage.className = '@container';
    stage.style.cssText = 'position:fixed;left:-10000px;top:0;width:680px;pointer-events:none;';
    const copy = face.cloneNode(true) as HTMLElement;
    copy.removeAttribute('inert');
    copy.removeAttribute('aria-hidden');
    stage.appendChild(copy);
    document.body.appendChild(stage);
    try {
      await Promise.all(Array.from(copy.querySelectorAll('img')).map(img => img.decode().catch(() => undefined)));
      return await toCanvas(copy, options);
    } finally {
      stage.remove();
    }
  }

  async saveCard(): Promise<void> {
    if (this.saving) {
      return;
    }
    this.saving = true;
    this.cdr.markForCheck();
    try {
      const options = {
        pixelRatio: 2,
        style: { transform: 'none', boxShadow: 'none', margin: '0' },
        filter: (node: HTMLElement) => !(node instanceof HTMLElement && 'exportSkip' in node.dataset)
      };
      const front = await this.captureFace(this.frontRef.nativeElement, options);
      const back = await this.captureFace(this.backRef.nativeElement, options);

      const pad = 64;
      const gap = 48;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(front.width, back.width) + pad * 2;
      canvas.height = front.height + back.height + gap + pad * 2;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('canvas');
      }
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--card2').trim();
      ctx.fillStyle = bg || '#f6f7fa';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(front, (canvas.width - front.width) / 2, pad);
      ctx.drawImage(back, (canvas.width - back.width) / 2, pad + front.height + gap);

      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) {
        throw new Error('blob');
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.profile.name.trim().replace(/\s+/g, '-')}-card.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.toast.show('Card saved');
    } catch {
      this.toast.show('Could not save the card');
    } finally {
      this.saving = false;
      this.cdr.markForCheck();
    }
  }
}
