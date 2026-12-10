import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  readonly name = PORTFOLIO.profile.name;
  readonly text = PORTFOLIO.footer.text;
  readonly updated = PORTFOLIO.meta.updated;
}
