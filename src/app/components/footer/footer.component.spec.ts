import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links the profile name to LinkedIn and shows the shared footer content', () => {
    const profileLink = fixture.nativeElement.querySelector(
      '.footer-brand',
    ) as HTMLAnchorElement;

    expect(profileLink.href).toBe(
      'https://www.linkedin.com/in/madhurpatilofficial/',
    );
    expect(profileLink.textContent).toContain('Madhur Patil');
    expect(fixture.nativeElement.textContent).toContain(
      'Designed & built with care.',
    );
    expect(fixture.nativeElement.textContent).toContain('© 2026 Madhur Patil');
  });
});
