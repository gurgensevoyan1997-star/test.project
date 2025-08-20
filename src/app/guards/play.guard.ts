import { CanActivateFn, Router } from '@angular/router';
import { UserInterface } from '../interfaces/userinterface';
import { inject } from '@angular/core';

export const playGuard: CanActivateFn = () => {
  const router = inject(Router)
  const navigation = router.getCurrentNavigation();
  const users: Array<UserInterface> = (navigation?.extras.state || []) as Array<UserInterface>;

  if (users.length) {
    return true
  } else {
    router.navigate(['/users'])
    return false
  }

};
