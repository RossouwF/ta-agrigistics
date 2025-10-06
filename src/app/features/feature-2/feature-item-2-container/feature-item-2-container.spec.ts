import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureItem2Container } from './feature-item-2-container';

describe('FeatureItem2Container', () => {
  let component: FeatureItem2Container;
  let fixture: ComponentFixture<FeatureItem2Container>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureItem2Container]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureItem2Container);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
