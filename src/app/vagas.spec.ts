import { TestBed } from '@angular/core/testing';

import { VagasService} from '../app/vagas.service';

describe('Vagas', () => {
  let service: VagasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VagasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
