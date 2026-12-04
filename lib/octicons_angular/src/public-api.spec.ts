/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  PlusIconComponent,
  plusIconData,
  OpBcfIconComponent,
  opBcfIconData,
  logIconData,

  sizeMap,
  toDOMString,
} from './public-api';

describe('Github native icon', () => {
  let component:PlusIconComponent;
  let fixture:ComponentFixture<PlusIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [PlusIconComponent]}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlusIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should render the svg', () => {
    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.children[0].tagName.toLowerCase()).toEqual('path');
    expect(iconElement.children[0].getAttribute('d')).toBeTruthy();
  });

  it('should render the title', () => {
    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.children[0].tagName.toLowerCase()).toEqual('path');

    fixture.componentRef.setInput('title', 'Some title');
    fixture.detectChanges();

    expect(iconElement.children[0].tagName.toLowerCase()).toEqual('title');
    expect(iconElement.children[1].tagName.toLowerCase()).toEqual('path');
    expect(iconElement.children[1].getAttribute('d')).toBeTruthy();
  });

  it('has the Primer octicon classes', () => {
    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.classList).toContain('octicon');
    expect(iconElement.classList).toContain('octicon-plus');
  });

  it('should export the SVG data', () => {
    expect(plusIconData).toBeDefined();
    expect(plusIconData['24']).toBeDefined();
    expect(plusIconData['24'].paths.length).toEqual(1);
  });
});

describe('OpenProject extension icon', () => {
  let component:OpBcfIconComponent;
  let fixture:ComponentFixture<OpBcfIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [OpBcfIconComponent]}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OpBcfIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('OpBcfIconComponent should create', () => {
    expect(component).toBeDefined();
  });

  it('OpBcfIconComponent should render the svg', () => {
    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.children[0].tagName.toLowerCase()).toEqual('path');
    expect(iconElement.children[0].getAttribute('d')).toBeTruthy();
    expect(iconElement.children[1].tagName.toLowerCase()).toEqual('path');
    expect(iconElement.children[1].getAttribute('d')).toBeTruthy();
    expect(iconElement.children[2].tagName.toLowerCase()).toEqual('path');
    expect(iconElement.children[2].getAttribute('d')).toBeTruthy();
  });

  it('OpBcfIconComponent has the Primer octicon classes', () => {
    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.classList).toContain('octicon');
    expect(iconElement.classList).toContain('octicon-op-bcf');
  });

  it('OpBcfIconComponent should export the SVG data', () => {
    expect(opBcfIconData).toBeDefined();
    expect(opBcfIconData['16']).toBeDefined();
    expect(opBcfIconData['16'].paths.length).toEqual(3);
  });
});

@Component({
  template: '<svg plus-icon class="foo"></svg>',
  imports: [PlusIconComponent],
})
class ClassHostComponent {}

describe('host classes', () => {
  it('keeps consumer classes alongside the octicon classes', async () => {
    await TestBed.configureTestingModule({imports: [ClassHostComponent]}).compileComponents();
    const fixture = TestBed.createComponent(ClassHostComponent);
    fixture.detectChanges();

    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg');

    expect(svg?.classList).toContain('octicon');
    expect(svg?.classList).toContain('octicon-plus');
    expect(svg?.classList).toContain('foo');
  });
});

describe('sizeMap', () => {
  it('can be copied and adjusted by consumers', () => {
    const custom = { ...sizeMap };
    custom.small = 20;

    expect(custom.small).toBe(20);
    expect(sizeMap.small).toBe(16);
  });
});

describe('rendering without Angular', () => {
  it('should render the SVG', () => {
    const rendered = toDOMString(logIconData);

    expect(rendered).toContain('<svg');
    expect(rendered).toContain(`<path d="${logIconData[24].paths[0]}"></path>`);
    expect(rendered).toContain('</svg>');
  });

  it('should render the small SVG', () => {
    const rendered = toDOMString(logIconData, 'small');

    expect(rendered).toContain('<svg');
    expect(rendered).toContain(`<path d="${logIconData[16].paths[0]}"></path>`);
    expect(rendered).toContain('</svg>');
  });

  it('should render the SVG attributes', () => {
    const rendered = toDOMString(logIconData, 'medium', { extra: '1' });

    expect(rendered).toContain('<svg');
    expect(rendered).toContain('extra="1"');
    expect(rendered).toContain(`<path d="${logIconData[24].paths[0]}"></path>`);
    expect(rendered).toContain('</svg>');
  });
});

describe('ARIA attributes', () => {
  let fixture:ComponentFixture<PlusIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [PlusIconComponent]}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlusIconComponent);
    fixture.detectChanges();
  });

  it('should not render aria-label when undefined', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-label')).toBeNull();
  });

  it('should render aria-label when set to non-empty value', () => {
    fixture.componentRef.setInput('aria-label', 'Add item');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-label')).toEqual('Add item');
  });

  it('should not render aria-labelledby when undefined', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-labelledby')).toBeNull();
  });

  it('should render aria-labelledby when set to non-empty value', () => {
    fixture.componentRef.setInput('aria-labelledby', 'my-label-id');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-labelledby')).toEqual('my-label-id');
  });

  it('should not render id when undefined', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('id')).toBeNull();
  });

  it('should render id when set to non-empty value', () => {
    fixture.componentRef.setInput('id', 'my-icon-id');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('id')).toEqual('my-icon-id');
  });

  it('should set aria-hidden to false when aria-label is set', () => {
    fixture.componentRef.setInput('aria-label', 'Add item');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');
  });

  it('should set aria-hidden to true when neither aria-label nor aria-labelledby is set', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });

  it('should set aria-hidden to false when aria-labelledby is set', () => {
    fixture.componentRef.setInput('aria-labelledby', 'my-label-id');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');
  });

  it('should prefer aria-labelledby over aria-label when both are provided', () => {
    fixture.componentRef.setInput('aria-label', 'Add item');
    fixture.componentRef.setInput('aria-labelledby', 'my-label-id');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-labelledby')).toEqual('my-label-id');
    expect(iconElement.getAttribute('aria-label')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');
  });

  it('should not render aria-label or aria-labelledby when aria-hidden is true', () => {
    // aria-hidden is true when both aria-label and aria-labelledby are not set
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
    expect(iconElement.getAttribute('aria-label')).toBeNull();
    expect(iconElement.getAttribute('aria-labelledby')).toBeNull();
  });

  it('should not render aria-label when set to empty string', () => {
    fixture.componentRef.setInput('aria-label', '');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-label')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });

  it('should not render aria-labelledby when set to empty string', () => {
    fixture.componentRef.setInput('aria-labelledby', '');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('aria-labelledby')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });
});

describe('tabindex attribute', () => {
  let fixture:ComponentFixture<PlusIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [PlusIconComponent]}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlusIconComponent);
    fixture.detectChanges();
  });

  it('should not render tabindex when undefined', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('tabindex')).toBeNull();
  });

  it('should render tabindex when set using tabIndex', () => {
    fixture.componentRef.setInput('tabIndex', 0);
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('tabindex')).toEqual('0');
  });

  it('should render tabindex when set to positive value', () => {
    fixture.componentRef.setInput('tabIndex', 1);
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('tabindex')).toEqual('1');
  });

  it('should render tabindex when set to negative value', () => {
    fixture.componentRef.setInput('tabIndex', -1);
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('tabindex')).toEqual('-1');
  });
});

describe('role attribute', () => {
  let fixture:ComponentFixture<PlusIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({imports: [PlusIconComponent]}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlusIconComponent);
    fixture.detectChanges();
  });

  it('should not render role when neither aria-label nor aria-labelledby is set', () => {
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });

  it('should render role="img" when aria-label is set', () => {
    fixture.componentRef.setInput('aria-label', 'Add item');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toEqual('img');
    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');
  });

  it('should render role="img" when aria-labelledby is set', () => {
    fixture.componentRef.setInput('aria-labelledby', 'my-label-id');
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toEqual('img');
    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');
  });

  it('should not render role="img" when aria-hidden is true', () => {
    // aria-hidden is true by default when neither aria-label nor aria-labelledby is set
    fixture.detectChanges();

    const iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });

  it('should ensure role="img" and aria-hidden="true" are mutually exclusive', () => {
    // Test 1: No labels - should have aria-hidden, no role
    fixture.detectChanges();
    let iconElement:HTMLElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');

    // Test 2: Add aria-label - should have role="img", aria-hidden="false"
    fixture.componentRef.setInput('aria-label', 'Add item');
    fixture.detectChanges();
    iconElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toEqual('img');
    expect(iconElement.getAttribute('aria-hidden')).toEqual('false');

    // Test 3: Remove aria-label - should have aria-hidden, no role
    fixture.componentRef.setInput('aria-label', undefined);
    fixture.detectChanges();
    iconElement = fixture.nativeElement;

    expect(iconElement.getAttribute('role')).toBeNull();
    expect(iconElement.getAttribute('aria-hidden')).toEqual('true');
  });
});
