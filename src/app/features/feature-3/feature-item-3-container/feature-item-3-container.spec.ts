import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureItem3Container } from './feature-item-3-container';

describe('FeatureItem3Container', () => {
  let component: FeatureItem3Container;
  let fixture: ComponentFixture<FeatureItem3Container>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureItem3Container]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureItem3Container);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
