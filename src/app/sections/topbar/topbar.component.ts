import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PORTFOLIO } from '../../data/portfolio.model';
import { ScrollSpyService } from '../../core/scroll-spy.service';
import { ThemeToggleComponent } from '../../shared/theme-toggle/theme-toggle.component';
import { LanguageSwitchComponent } from '../../shared/language-switch/language-switch.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [AsyncPipe, ThemeToggleComponent, LanguageSwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sticky top-0 z-40 -mx-[18px] block md:-mx-8 lg:-mx-12' },
  templateUrl: './topbar.component.html'
})
export class TopbarComponent {
  readonly name = PORTFOLIO.profile.name;
  readonly nav = PORTFOLIO.nav;
  readonly activeId$;

  constructor(spy: ScrollSpyService) {
    this.activeId$ = spy.activeId$;
  }
}
