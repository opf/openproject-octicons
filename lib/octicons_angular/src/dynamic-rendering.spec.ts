import { NgComponentOutlet } from '@angular/common';
import {
  ApplicationRef,
  Component,
  createComponent,
  EnvironmentInjector,
  inputBinding,
  signal,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  OcticonComponentType,
  OpBcfIconComponent,
  opBcfIconData,
  PlusIconComponent,
} from './public-api';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

@Component({
  template: '<ng-container *ngComponentOutlet="icon(); inputs: inputs()" />',
  imports: [NgComponentOutlet],
})
class OutletHostComponent {
  readonly icon = signal<OcticonComponentType>(PlusIconComponent);
  readonly inputs = signal<Record<string, unknown>>({ size: 'small' });
}

describe('rendering icon components dynamically', () => {
  let fixture:ComponentFixture<OutletHostComponent>;

  const svg = ():SVGElement => {
    const el:SVGElement|null = (fixture.nativeElement as HTMLElement).querySelector('svg');
    if (!el) throw new Error('no svg rendered');
    return el;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [OutletHostComponent] }).compileComponents();
    fixture = TestBed.createComponent(OutletHostComponent);
    fixture.detectChanges();
  });

  it('renders an svg in the SVG namespace', () => {
    expect(svg().namespaceURI).toBe(SVG_NAMESPACE);
    expect(svg().hasAttribute('plus-icon')).toBe(true);

    const path = svg().querySelector('path');

    expect(path?.namespaceURI).toBe(SVG_NAMESPACE);
    expect(path?.getAttribute('d')).toBeTruthy();
  });

  it('applies inputs', () => {
    expect(svg().style.height).toBe('16px');

    fixture.componentInstance.inputs.set({ size: 'large' });
    fixture.detectChanges();

    expect(svg().style.height).toBe('64px');
  });

  it('swaps icons cleanly', () => {
    fixture.componentInstance.icon.set(OpBcfIconComponent);
    fixture.detectChanges();

    const svgs = (fixture.nativeElement as HTMLElement).querySelectorAll('svg');

    expect(svgs.length).toBe(1);
    expect(svg().hasAttribute('op-bcf-icon')).toBe(true);
    expect(svg().hasAttribute('plus-icon')).toBe(false);
    expect(svg().querySelector('path')?.getAttribute('d')).toBe(opBcfIconData['16'].paths[0]);
  });

  it('exposes an accessible label when given', () => {
    fixture.componentInstance.inputs.set({ 'aria-label': 'Add' });
    fixture.detectChanges();

    expect(svg().getAttribute('role')).toBe('img');
    expect(svg().getAttribute('aria-label')).toBe('Add');
    expect(svg().getAttribute('aria-hidden')).toBe('false');
  });
});

describe('removing outlet inputs', () => {
  it('falls back to the defaults', async () => {
    await TestBed.configureTestingModule({ imports: [OutletHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(OutletHostComponent);
    fixture.componentInstance.inputs.set({ size: 'large', fill: 'red', verticalAlign: 'middle' });
    fixture.detectChanges();

    fixture.componentInstance.inputs.set({});
    fixture.detectChanges();

    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg');

    expect(svg?.style.height).toBe('32px');
    expect(svg?.getAttribute('fill')).toBe('currentColor');
    expect(svg?.style.verticalAlign).toBe('text-bottom');
  });
});

describe('rendering icon components with createComponent', () => {
  it('renders via inputBinding', () => {
    const appRef = TestBed.inject(ApplicationRef);
    const ref = createComponent(PlusIconComponent, {
      environmentInjector: TestBed.inject(EnvironmentInjector),
      bindings: [inputBinding('size', () => 'xsmall')],
    });
    appRef.attachView(ref.hostView);
    ref.changeDetectorRef.detectChanges();

    const el = ref.location.nativeElement as SVGElement;

    expect(el.tagName.toLowerCase()).toBe('svg');
    expect(el.namespaceURI).toBe(SVG_NAMESPACE);
    expect(el.style.height).toBe('12px');

    ref.destroy();
  });
});
