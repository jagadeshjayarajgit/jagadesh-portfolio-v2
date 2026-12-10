import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PORTFOLIO } from '../../data/portfolio.model';
import { ScrollSpyService } from '../../core/scroll-spy.service';

@Component({
  selector: 'app-bottom-tabs',
  standalone: true,
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bottom-tabs.component.html'
})
export class BottomTabsComponent {
  readonly nav = PORTFOLIO.nav;
  readonly activeId$;

  constructor(spy: ScrollSpyService) {
    this.activeId$ = spy.activeId$;
  }
}
