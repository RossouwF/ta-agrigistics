import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureItem4Container } from './feature-item-4-container';

describe('FeatureItem4Container', () => {
  let component: FeatureItem4Container;
  let fixture: ComponentFixture<FeatureItem4Container>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureItem4Container]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureItem4Container);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
