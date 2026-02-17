import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu'; // ajuste o caminho
import { VagasService } from './vagas.service';
import { Vaga } from './models/Vagas.model';
import { Rodape } from './rodape/rodape';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Menu, Rodape],
  template: `
    <app-menu></app-menu>

    <router-outlet></router-outlet>

    <app-rodape></app-rodape>
  `
})
export class AppComponent implements OnInit {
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
