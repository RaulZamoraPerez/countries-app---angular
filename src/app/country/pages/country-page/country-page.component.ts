import {  Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NotFound } from "../../../shared/components/not-found/not-found";
import { CountryInformation } from "./country-information/country-information";

@Component({
  selector: 'country-page',
  imports: [NotFound, CountryInformation],
  templateUrl: './country-page.component.html',

})
export class CountryPageComponent {


  //la ruta activa - obtener los parametros de la url
  countryCode = inject(ActivatedRoute).snapshot.params['code'];

  countryService = inject(CountryService)



  // rxResource para obtener data de manera reactiva
   countryResource = rxResource({
      params: () => ({ code: this.countryCode }),
      stream:  ({ params }) => {

        return this.countryService.searchCountryByAlphaCode(params.code)


      }

    });

}
