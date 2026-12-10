import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ScrollSpyService } from '../../core/scroll-spy.service';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scroll-progress.component.html'
})
export class ScrollProgressComponent {
  readonly progress$;
  readonly scrolledFar$;

  constructor(spy: ScrollSpyService) {
    this.progress$ = spy.progress$;
    this.scrolledFar$ = spy.scrolledFar$;
  }

  toTop(): void {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
