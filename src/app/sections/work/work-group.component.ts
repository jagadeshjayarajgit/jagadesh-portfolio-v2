import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { WorkGroup } from '../../data/portfolio.model';
import { LogoComponent } from '../../shared/logo/logo.component';
import { ProjectCardComponent } from './project-card.component';

@Component({
  selector: 'app-work-group',
  standalone: true,
  imports: [LogoComponent, ProjectCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './work-group.component.html'
})
export class WorkGroupComponent {
  @Input({ required: true }) group!: WorkGroup;
  @Input() openIds: Set<string> = new Set();
  @Output() toggled = new EventEmitter<{ id: string; open: boolean }>();
}
