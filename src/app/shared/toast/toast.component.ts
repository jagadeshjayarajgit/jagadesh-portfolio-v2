import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toast.component.html'
})
export class ToastComponent {
  last = '';
  readonly message$;

  constructor(toast: ToastService) {
    this.message$ = toast.message$.pipe(
      map(m => {
        if (m) {
          this.last = m;
        }
        return m;
      })
    );
  }
}
