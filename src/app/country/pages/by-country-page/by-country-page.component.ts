import {  Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'by-country-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',

})
export class ByCountryPageComponent {


countryService = inject(CountryService);

  query = signal('');



 //rxresource con observables

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream:  ({ params }) => {

      if (!params.query) return of([]);

      return this.countryService.searchByCountry(params.query)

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
