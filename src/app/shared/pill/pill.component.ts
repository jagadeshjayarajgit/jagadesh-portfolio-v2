import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PillColor } from '../../data/portfolio.model';

@Component({
  selector: 'app-pill',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  templateUrl: './pill.component.html'
})
export class PillComponent {
  @Input() color: PillColor = 'v';
  @Input() size: 'sm' | 'md' = 'md';
  @Input() href: string | null = null;
  @Input() external = false;
  @Input() download: string | null = null;
  @Input() button = false;
  @Input() cls = '';
  @Output() pressed = new EventEmitter<void>();

  get classes(): string {
    const size = this.size === 'sm' ? 'pill-sm' : 'pill-md';
    return `pill pastel ${size} c-${this.color} ${this.cls}`;
  }
}
