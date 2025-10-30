import { Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService);

  query = signal('');


   //rxresource con observables
  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream:  ({ params }) => {

      if (!params.query) return of([]);

      return this.countryService.searchByCapital(params.query)

    }

  });


  //resoruce con promesas

  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {

  //     if (!params.query) return [];

  //     return await firstValueFrom(
  //       this.countryService.searchByCapital(params.query)
  //     )
  //   }

  // });

  // es equivalente a:


  // isLoading = signal(false);
  // isError = signal<string | null>(null);

  // countries = signal<Country[]>([]);

  // onSearch(query: string) {
  //   this.countryService.searchByCapital(query)

  //   .subscribe( {
  //       next: (value) =>{
  //         this.isLoading.set(false);
  //         this.countries.set(value);
  //       },
  //       error: (err)=>{
  //         this.isLoading.set(false);
  //         this.countries.set([]);
  //         this.isError.set(err.message);
  //       }
  //   })
}

