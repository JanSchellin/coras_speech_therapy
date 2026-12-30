import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders the shared navigation and exact copy for each route', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const navigationText = fixture.nativeElement.querySelector('header').textContent as string;
    expect(navigationText).toContain('Über mich');
    expect(navigationText).toContain('Leistungen');
    expect(navigationText).toContain('Terminvergabe');
    expect(navigationText).toContain('Kontakt');
    expect(navigationText).not.toContain('Impressum');
    const footerLinks = fixture.nativeElement.querySelectorAll(
      'footer a',
    ) as NodeListOf<HTMLAnchorElement>;
    expect(Array.from(footerLinks, (link) => link.getAttribute('href'))).toEqual([
      '/impressum',
      '/datenschutz',
    ]);

    const router = TestBed.inject(Router);
    const routeCopy = [
      ['/', "Every child has a song inside, it's our job to turn up the volume."],
      ['/leistungen', 'Sprachentwicklungsstörungen'],
      ['/terminvergabe', 'Was Sie zum ersten Termin mitbringen sollten'],
      ['/kontakt', 'Niedersachsenstraße 64'],
      ['/impressum', 'Praxis für Logopädie Cora-Zoé Grube'],
      ['/datenschutz', 'Datenschutzerklärung'],
    ];

    for (const [url, expectedCopy] of routeCopy) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.nativeElement.textContent).toContain(expectedCopy);
    }

    await router.navigateByUrl('/terminvergabe');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Verordnungsgebühr von 15 €');

    fixture.destroy();
  });

  it('shows the confirmed imprint details and contact links', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/impressum');
    fixture.detectChanges();
    await fixture.whenStable();

    const imprint = fixture.nativeElement.querySelector('app-imprint-page') as HTMLElement;
    expect(imprint.textContent).toContain('Inhaberin: Cora-Zoé Grube');
    expect(imprint.textContent).toContain('Niedersachsenstraße 64');
    expect(imprint.textContent).toContain('Logopädin, verliehen in Deutschland');
    expect(imprint.textContent).toContain('Landkreis Harburg – Gesundheitsamt');
    expect(imprint.textContent).toContain('21423 Winsen (Luhe)');
    expect(imprint.querySelector('a[href="tel:+491629798315"]')?.textContent).toContain(
      '+49 162 9798 315',
    );
    expect(imprint.querySelector('a[href="mailto:therapie@logopaedie-grube.de"]')).not.toBeNull();
    expect(
      imprint.querySelector('a[href="https://www.gesetze-im-internet.de/logopg/"]'),
    ).not.toBeNull();
    expect(
      imprint.querySelector('a[href="https://www.gesetze-im-internet.de/logapro/"]'),
    ).not.toBeNull();

    fixture.destroy();
  });

  it('makes the contact page phone number and email address actionable', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/kontakt');
    fixture.detectChanges();
    await fixture.whenStable();

    const contact = fixture.nativeElement.querySelector('app-contact-page') as HTMLElement;
    expect(contact.querySelector('a[href="tel:+491629798315"]')?.textContent).toContain(
      '+49 162 9798 315',
    );
    expect(
      contact.querySelector('a[href="mailto:therapie@logopaedie-grube.de"]')?.textContent,
    ).toContain('therapie@logopaedie-grube.de');

    fixture.destroy();
  });

  it('shows an attributed map preview and a dialog in the practice address panel', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/kontakt');
    fixture.detectChanges();
    await fixture.whenStable();

    const contact = fixture.nativeElement.querySelector('app-contact-page') as HTMLElement;
    const addressPanel = Array.from(contact.querySelectorAll('.contact-panel')).find(
      (panel) => panel.querySelector('h2')?.textContent?.trim() === 'Praxisadresse',
    );
    expect(addressPanel?.querySelector('.map-preview img')?.getAttribute('src')).toBe(
      '/images/anfahrtsskizze.png',
    );
    expect(
      addressPanel?.querySelector('.map-attribution a[href="https://www.openstreetmap.org/copyright"]'),
    ).not.toBeNull();
    expect(
      addressPanel?.querySelector('a[href="https://opendatacommons.org/licenses/odbl/1-0/"]'),
    ).not.toBeNull();
    expect(addressPanel?.querySelector('dialog[aria-labelledby="map-dialog-title"] img')).not.toBeNull();

    fixture.destroy();
  });

  it('lists the two therapists in the surrounding area on the contact page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/kontakt');
    fixture.detectChanges();
    await fixture.whenStable();

    const contact = fixture.nativeElement.querySelector('app-contact-page') as HTMLElement;
    expect(contact.textContent).toContain('Ergotherapiepraxis Miriam Mehnert');
    expect(contact.textContent).toContain('Bahnhofstrasse 36');
    expect(contact.textContent).toContain('27389 Lauenbrück');
    expect(contact.textContent).toContain('Praxis für Logopädie Mirjam Mohn');
    expect(contact.textContent).toContain('Verdener Straße 15a');
    expect(contact.textContent).toContain('29640 Schneverdingen');
    expect(contact.textContent).toContain('Glüsinger Weg 7');
    expect(contact.textContent).toContain('21255 Tostedt');

    fixture.destroy();
  });

  it('shows an icon and divider in the services heading panel', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/leistungen');
    fixture.detectChanges();
    await fixture.whenStable();

    const services = fixture.nativeElement.querySelector('app-services-page') as HTMLElement;
    const headingPanel = services.querySelector('.home-visits');
    expect(headingPanel?.querySelector('h2')?.textContent?.trim()).toBe('Leistungen');
    expect(headingPanel?.querySelector('.home-icon svg')).not.toBeNull();
    expect(headingPanel?.querySelector('.section-rule')).not.toBeNull();
    expect(headingPanel?.querySelector('.lead-copy')).not.toBeNull();
    expect(headingPanel?.querySelector('.therapy-list')).not.toBeNull();
    expect(headingPanel?.contains(services.querySelector('.follow-up'))).toBe(false);

    fixture.destroy();
  });
});
