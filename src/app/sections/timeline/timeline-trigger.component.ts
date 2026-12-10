import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TimelineEntry } from '../../data/portfolio.model';
import { LogoComponent } from '../../shared/logo/logo.component';

@Component({
  selector: 'app-timeline-trigger',
  standalone: true,
  imports: [LogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './timeline-trigger.component.html'
})
export class TimelineTriggerComponent {
  @Input({ required: true }) entry!: TimelineEntry;
  @Input() open = false;
  @Input() desktop = false;
  @Input() panelId = '';
  @Output() toggled = new EventEmitter<void>();
}
