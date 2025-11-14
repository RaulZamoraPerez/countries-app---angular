import {  Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'by-country-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',

})
export class ByCountryPageComponent {


  countryService = inject(CountryService);



  activdatedRoute = inject(ActivatedRoute);//injeccion de la ruta activa

  queryParam = this.activdatedRoute.snapshot.queryParamMap.get('query') || '';//obtener el query param 'query' o cadena vacia
   query = linkedSignal(()=> this.queryParam);//estado reactivo vinculado al query param

//navegacion y qiery params
  router = inject(Router);// router navegacion

   //rxresource con observables
  countryResource = rxResource({
    params: () => ({ query: this.query() }),

    stream:  ({ params }) => {


      if (!params.query) return of([]);

      //cuando tenemos el query, navegamos a la url con los query params

      this.router.navigate(['/country/by-capital'], {
        queryParams: {
           query: params.query

           }
      });

      return this.countryService.searchByCapital(params.query)

    }

  });
}

  //resource con promesas

//   countryResource = resource({
//     params: () => ({ query: this.query() }),
//     loader: async ({ params }) => {

//       if (!params.query) return [];


//       return await firstValueFrom(
//         this.countryService.searchByCountry(params.query)
//       )
//     }

//   });

// }


//necesita retornar una promesa o un observable

//firstValueFrom: Convierte un Observable en una
// Promesa, resolviendo con el primer valor emitido por el Observable.
