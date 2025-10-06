import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedBarActions } from './shared-bar-actions';

describe('SharedBarActions', () => {
  let component: SharedBarActions;
  let fixture: ComponentFixture<SharedBarActions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedBarActions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedBarActions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
