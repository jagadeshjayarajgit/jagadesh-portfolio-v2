import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PORTFOLIO } from './data/portfolio.model';
import { ThemeService } from './core/theme.service';
import { ToastService } from './core/toast.service';
import { ViewportService } from './core/viewport.service';
import { isShortcutAllowed } from './core/shortcuts';
import { ScrollProgressComponent } from './sections/scroll-progress/scroll-progress.component';
import { TopbarComponent } from './sections/topbar/topbar.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { TimelineComponent } from './sections/timeline/timeline.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { WorkComponent } from './sections/work/work.component';
import { ContactComponent } from './sections/contact/contact.component';
import { FooterComponent } from './sections/footer/footer.component';
import { BottomTabsComponent } from './sections/bottom-tabs/bottom-tabs.component';
import { ToastComponent } from './shared/toast/toast.component';
import { IdCardComponent } from './sections/id-card/id-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ScrollProgressComponent, TopbarComponent, HeroComponent, AboutComponent, TimelineComponent,
    SkillsComponent, WorkComponent, ContactComponent, FooterComponent, BottomTabsComponent, ToastComponent, IdCardComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly pageTitle = PORTFOLIO.meta.title;
  private readonly awayTitle = `👋 Come back soon – ${PORTFOLIO.profile.name.split(' ')[0]}`;

  constructor(
    private title: Title,
    private theme: ThemeService,
    private toast: ToastService,
    private viewport: ViewportService
  ) {
    this.title.setTitle(this.pageTitle);
    console.log(
      `Hey 👋 curious about the code? Hand-built with Angular and Tailwind CSS. Say hello at ${PORTFOLIO.links.email}`
    );
  }

  @HostListener('document:visibilitychange')
  onVisibilityChange(): void {
    this.title.setTitle(document.hidden ? this.awayTitle : this.pageTitle);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.viewport.isDesktop || !isShortcutAllowed(event) || event.key.toLowerCase() !== 't') {
      return;
    }
    this.theme.toggle();
    this.toast.show(this.theme.theme === 'dark' ? 'Dark theme' : 'Light theme');
  }
}
