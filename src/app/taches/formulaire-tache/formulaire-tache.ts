
import { Component, inject, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tache } from '../tache.model';
import { TacheService } from '../tache-service';
import { messageErreur } from '../message-erreur';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulaire-tache',
  styleUrl: './formulaire-tache.css',
  templateUrl: './formulaire-tache.html',
})
export class FormulaireTache {
  private readonly service = inject(TacheService);

  readonly creee = output<Tache>();

  protected readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
  });

  protected readonly titre = this.formulaire.controls.titre;
  protected readonly erreur = signal<string | null>(null);
  protected readonly envoi = signal(false);

  protected soumettre(): void {
    this.erreur.set(null);

    if (this.titre.invalid) {
      this.titre.markAsTouched();
      return;
    }

    this.envoi.set(true);

    this.service.creer(this.titre.value).subscribe({
      next: (tache) => {
        this.creee.emit(tache);
        this.titre.reset();
        this.envoi.set(false);
      },
      error: (err) => {
        this.erreur.set(messageErreur(err));
        this.envoi.set(false);
      },
    });
  }
}
