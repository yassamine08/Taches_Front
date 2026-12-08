
import { HttpErrorResponse } from '@angular/common/http';

export function messageErreur(err: HttpErrorResponse): string {
  if (err.error?.detail) {
    return err.error.detail;
  }

  if (err.status === 0 || err.status >= 500) {
    return 'API injoignable : le serveur Spring Boot est-il démarré ?';
  }

  return `Erreur inattendue (code ${err.status}).`;
}
