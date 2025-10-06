import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureItem5Container } from './feature-item-5-container';

describe('FeatureItem5Container', () => {
  let component: FeatureItem5Container;
  let fixture: ComponentFixture<FeatureItem5Container>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureItem5Container]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureItem5Container);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
