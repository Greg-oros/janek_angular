import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OMnieComponent } from './o-mnie.component';

describe('OMnieComponent', () => {
  let component: OMnieComponent;
  let fixture: ComponentFixture<OMnieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OMnieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OMnieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
