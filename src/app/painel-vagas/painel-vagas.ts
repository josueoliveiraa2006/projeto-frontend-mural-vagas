import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Vaga } from '../models/Vagas.model';
import { VagasService } from '../vagas.service';

@Component({
  selector: 'app-painel-vagas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './painel-vagas.html',
  styleUrls: ['./painel-vagas.css'],
})
export class PainelVagas implements OnInit {

  public vaga: Vaga = new Vaga(0, '', '', '', 0);
  public vagas: Vaga[] = [];

  constructor(
    private vagasService: VagasService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  cadastrar() {
    this.vagasService['cadastrarVaga'](this.vaga).subscribe(
      () => {
        this.vaga = new Vaga(0, '', '', '', 0);
        this.router.navigate(['/mural']);
      },
      (      err: any) => console.error('erro ao cadastrar', err)
    );
  }

  atualizar(id: number) {
    this.vagasService.atualizarVaga(id, this.vaga).subscribe(
      () => this.router.navigate(['/mural']),
      err => console.error('erro ao atualizar', err)
    );
  }

  excluir(id: number) {
    this.vagasService.removerVaga(id).subscribe(
      () => this.router.navigate(['/mural']),
      err => console.error('erro ao excluir', err)
    );
  }
}
