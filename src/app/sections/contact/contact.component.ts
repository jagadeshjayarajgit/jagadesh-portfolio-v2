import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PillColor, PORTFOLIO, RESUME_FILE_NAME } from '../../data/portfolio.model';
import { ToastService } from '../../core/toast.service';
import { PillComponent } from '../../shared/pill/pill.component';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';

interface ContactLink { label: string; url: string; color: PillColor; download?: string; }

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [PillComponent, SectionHeadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  readonly heading = PORTFOLIO.contact.heading;
  readonly email = PORTFOLIO.links.email;
  readonly links: ContactLink[];
  readonly btn = 'w-full min-h-11 [--pill-py:13px] md:w-auto md:min-h-0 md:[--pill-py:8px] md:[--pill-px:16px]';

  constructor(private toast: ToastService) {
    const l = PORTFOLIO.links;
    const candidates: { label: string; url: string | null; color: PillColor; download?: string }[] = [
      { label: l.linkedin.label, url: l.linkedin.url, color: 'v' },
      { label: l.github.label, url: l.github.url, color: 'b' },
      { label: l.resume.label, url: l.resume.url, color: 'y', download: RESUME_FILE_NAME }
    ];
    this.links = candidates.filter((c): c is ContactLink => !!c.url);
  }

  copyEmail(): void {
    const clipboard = navigator.clipboard;
    if (!clipboard) {
      this.toast.show(this.email, 2500);
      return;
    }
    clipboard.writeText(this.email).then(
      () => this.toast.show('Email copied ✓'),
      () => this.toast.show(this.email, 2500)
    );
  }
}
