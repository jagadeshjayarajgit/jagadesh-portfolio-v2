import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-heading.component.html'
})
export class SectionHeadingComponent {
  @Input({ required: true }) label = '';
}
