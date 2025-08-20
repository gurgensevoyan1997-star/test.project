import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserInterfeis } from '../interfeisis/usersinterfes';

export const playGuard: CanActivateFn = () => {
  const router = inject(Router);
  const  navigation = router.getCurrentNavigation();
  const user = (navigation?.extras.state || null) as UserInterfeis;
   if(user){
    return true;
   } else{
    alert('tvyalner@ bacakaum en')
    router.navigate(['users'])
    return false;
   }
  
};
