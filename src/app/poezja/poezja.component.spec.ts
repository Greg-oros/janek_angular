import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoezjaComponent } from './poezja.component';

describe('PoezjaComponent', () => {
  let component: PoezjaComponent;
  let fixture: ComponentFixture<PoezjaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PoezjaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoezjaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
