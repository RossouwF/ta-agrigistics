import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedBarNavigation } from './shared-bar-navigation';

describe('SharedBarNavigation', () => {
  let component: SharedBarNavigation;
  let fixture: ComponentFixture<SharedBarNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedBarNavigation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedBarNavigation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
