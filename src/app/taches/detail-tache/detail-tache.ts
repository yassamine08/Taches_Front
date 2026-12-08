import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Tache } from '../tache.model';
import { TacheService } from '../tache-service';
import { messageErreur } from '../message-erreur';

@Component({
  imports: [RouterLink],
  selector: 'app-detail-tache',
  styleUrl: './detail-tache.css',
  templateUrl: './detail-tache.html',
})
export class DetailTache implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(TacheService);

  protected readonly tache = signal<Tache | null>(null);
  protected readonly erreur = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.trouver(id).subscribe({
      next: (tache) => this.tache.set(tache),
      error: (err) => this.erreur.set(messageErreur(err)),
    });
  }
}