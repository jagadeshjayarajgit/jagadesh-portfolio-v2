import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TimelineEntry } from '../../data/portfolio.model';
import { LogoComponent } from '../../shared/logo/logo.component';
import { PillComponent } from '../../shared/pill/pill.component';

@Component({
  selector: 'app-timeline-panel',
  standalone: true,
  imports: [LogoComponent, PillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './timeline-panel.component.html'
})
export class TimelinePanelComponent {
  @Input({ required: true }) entry!: TimelineEntry;
  @Input() desktop = false;
}
