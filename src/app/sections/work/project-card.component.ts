import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Project } from '../../data/portfolio.model';
import { PillComponent } from '../../shared/pill/pill.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [PillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './project-card.component.html'
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input() open = false;
  @Output() toggled = new EventEmitter<boolean>();

  get visibleLinks(): { label: string; url: string }[] {
    return (this.project.links ?? []).filter((l): l is { label: string; url: string } => !!l.url);
  }

  readonly label ='mb-2 font-mono text-[11px] font-normal uppercase tracking-[.08em] text-muted';

  onToggle(event: Event): void {
    const isOpen = (event.target as HTMLDetailsElement).open;
    if (isOpen !== this.open) {
      this.toggled.emit(isOpen);
    }
  }
}
