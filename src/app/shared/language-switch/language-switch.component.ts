import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { Language, LANGUAGE, LANGUAGE_KEY } from '../../data/portfolio.model';

interface LanguageOption { code: Language; short: string; name: string; }

@Component({
  selector: 'app-language-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './language-switch.component.html'
})
export class LanguageSwitchComponent {
  @ViewChild('confirm', { static: true }) confirmRef!: ElementRef<HTMLDialogElement>;

  readonly current: Language = LANGUAGE;
  readonly options: LanguageOption[] = [
    { code: 'en', short: 'EN', name: 'English' },
    { code: 'ta', short: 'த', name: 'தமிழ்' }
  ];
  readonly btn = 'inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2.5 text-[12.5px] font-semibold transition-colors duration-200';
  pending: LanguageOption | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  choose(option: LanguageOption): void {
    if (option.code === this.current) {
      return;
    }
    this.pending = option;
    this.cdr.markForCheck();
    this.confirmRef.nativeElement.showModal();
  }

  cancel(): void {
    this.confirmRef.nativeElement.close();
  }

  onBackdropClick(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      this.cancel();
    }
  }

  apply(): void {
    if (!this.pending) {
      return;
    }
    try {
      localStorage.setItem(LANGUAGE_KEY, this.pending.code);
    } catch {
      return;
    }
    location.reload();
  }
}
