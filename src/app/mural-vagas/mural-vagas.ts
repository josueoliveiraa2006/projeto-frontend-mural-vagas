import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VagasService } from '../vagas.service';
import { Vaga } from '../models/Vagas.model';


@Component({
  selector: 'app-mural-vagas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mural-vagas.html',
  styleUrls: ['./mural-vagas.css']
})
export class MuralVagasComponent implements OnInit {

  vagas: Vaga[] = [];

  constructor(private vagasService: VagasService) {}

  ngOnInit(): void {
    this.listarVagas();
  }

  listarVagas(): void {
  this.vagasService.getVagas().subscribe(vagas => {
    this.vagas = vagas;
  });
  }
}
