import { CanDeactivateFn } from '@angular/router';
import { PlayComponent } from '../play/play.component';

export const playDestroyGuard: CanDeactivateFn<PlayComponent> = (component) => {
    if (component.winner) {
      return true
    } else {
      return false
    }
};
