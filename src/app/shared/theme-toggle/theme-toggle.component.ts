import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './theme-toggle.component.html'
})
export class ThemeToggleComponent {
  readonly btn = 'inline-flex h-[30px] w-9 items-center justify-center rounded-full transition-colors duration-200';
  readonly theme$;

  constructor(public themeService: ThemeService) {
    this.theme$ = themeService.theme$;
  }
}
