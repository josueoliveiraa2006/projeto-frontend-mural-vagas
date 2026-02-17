import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuralVagasComponent } from './mural-vagas';

describe('MuralVagasComponent', () => {
  let component: MuralVagasComponent;
  let fixture: ComponentFixture<MuralVagasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuralVagasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuralVagasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
