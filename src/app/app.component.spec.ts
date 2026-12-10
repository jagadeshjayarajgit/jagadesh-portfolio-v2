import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { PORTFOLIO } from './data/portfolio.model';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the name from portfolio.json', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(PORTFOLIO.profile.name);
  });

  it('should render every nav section', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    for (const item of PORTFOLIO.nav) {
      expect(compiled.querySelector('#' + item.id)).not.toBeNull();
    }
  });
});
