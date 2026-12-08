
import { Component, OnInit, inject, signal } from '@angular/core';
import { Tache } from '../tache.model';
import { TacheService } from '../tache-service';
import { messageErreur } from '../message-erreur';
import { FormulaireTache } from '../formulaire-tache/formulaire-tache';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, FormulaireTache],
  selector: 'app-liste-taches',
  styleUrl: './liste-taches.css',
  templateUrl: './liste-taches.html',
})
export class ListeTaches implements OnInit {
  private readonly service = inject(TacheService);

  protected readonly taches = signal<Tache[]>([]);
  protected readonly chargement = signal(true);
  protected readonly erreur = signal<string | null>(null);

  ngOnInit(): void {
    this.charger();
  }

  protected charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);

    this.service.lister().subscribe({
      next: (liste) => {
        this.taches.set(liste);
        this.chargement.set(false);
      },
      error: (err) => {
        this.erreur.set(messageErreur(err));
        this.chargement.set(false);
      },
    });
  }
  protected ajouter(tache: Tache): void {
  this.taches.update((liste) => [...liste, tache]);
}
}
