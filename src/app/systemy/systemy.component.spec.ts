import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemyComponent } from './systemy.component';

describe('SystemyComponent', () => {
  let component: SystemyComponent;
  let fixture: ComponentFixture<SystemyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SystemyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
