import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.model';
import { ToastService } from '../../core/toast.service';
import { ViewportService } from '../../core/viewport.service';
import { isShortcutAllowed } from '../../core/shortcuts';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';
import { WorkGroupComponent } from './work-group.component';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [SectionHeadingComponent, WorkGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './work.component.html'
})
export class WorkComponent {
  readonly groups = PORTFOLIO.work;
  private readonly allIds = PORTFOLIO.work.flatMap(g => g.projects.map(p => p.id));
  openProjects = new Set<string>();

  constructor(private toast: ToastService, private viewport: ViewportService) {}

  get allOpen(): boolean {
    return this.allIds.length > 0 && this.allIds.every(id => this.openProjects.has(id));
  }

  toggleAll(): void {
    this.openProjects = this.allOpen ? new Set() : new Set(this.allIds);
  }

  setOpen(id: string, open: boolean): void {
    const next = new Set(this.openProjects);
    if (open) {
      next.add(id);
    } else {
      next.delete(id);
    }
    this.openProjects = next;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.viewport.isDesktop || !isShortcutAllowed(event) || event.key.toLowerCase() !== 'e') {
      return;
    }
    this.toggleAll();
    this.toast.show(this.allOpen ? 'All projects expanded' : 'All projects collapsed');
  }
}
