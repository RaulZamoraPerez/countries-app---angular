import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import {  of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {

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

