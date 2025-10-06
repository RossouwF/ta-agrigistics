import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureItem1Container } from './feature-item-1-container';

describe('FeatureItem1Container', () => {
  let component: FeatureItem1Container;
  let fixture: ComponentFixture<FeatureItem1Container>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureItem1Container]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureItem1Container);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
