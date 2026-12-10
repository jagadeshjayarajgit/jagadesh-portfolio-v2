import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Logo } from '../../data/portfolio.model';

@Component({
  selector: 'app-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex shrink-0' },
  templateUrl: './logo.component.html'
})
export class LogoComponent {
  @Input({ required: true }) logo!: Logo;
  @Input() size = 36;
  @Input() shape: 'circle' | 'square' = 'circle';

  get radius(): string {
    return this.shape === 'square' ? 'rounded-[10px]' : 'rounded-full';
  }

  get fontSize(): number {
    const letters = this.logo.monogram?.length ?? 1;
    return Math.round(this.size * (letters > 1 ? 0.36 : 0.44));
  }
}
