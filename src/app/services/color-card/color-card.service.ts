import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { ColorCard } from '../../pages/colors-page/color-card/color-card.component'
import { Color } from '../../models/color.model'
import {Observable, EMPTY} from "rxjs"

@Service()
export class ColorService {
    private readonly colorHttp = inject(HttpClient);

    /**
     * Need to include error handling and ensuring correct codes are sent
     */
     getAllColors(): Observable<Color[]> {

        return this.colorHttp.get<Color[]>('http://localhost:3000/api/colors');
    }

    /**
     * Build the color cards once we have the colors data
     */
    
        
     }
    // getAllColors(): Observable<Color[]> {
    //     let returnedData: any= EMPTY;
    //     this.colorHttp.get<Color[]>('http://localhost:3000/api/colors').subscribe({
    //         next: data => {
    //             //console.log('service next data: ', data);
    //             // assign the data to returnedData variable
    //             returnedData = data;
    //         },
    //         error: err => {

    //         },
    //         complete: () => {

    //             console.log('service complete: ', returnedData);
    //             if (returnedData !== EMPTY) {
    //                 console.log('service returning filled observable');
    //                 return returnedData;
    //             } else {
    //                 console.log('service returning EMPTY observable');
    //                 return EMPTY;
    //             }
    //         }
    //     })
    // }


    /**
     * URL: paint-compare.com/<brand>/colors/<color-section>
     * loadSelectedColor(brandName: String, colorSection: String )
     * 

     * 
     * 
     */

    /**
     * 
     * @param brandName 
     * @param colorSection 
     * 
     * brandName: pulled from the URL, used to ensure we aren't pulling from the wrong company if they want a specific color
     * (ie. Sherwin-Williams and HGTV both have an 'Evergreen Fog')
     * 
     * colorSection: also pulled from the URL, used to grab all the colors in that section
     * (ie. Red, Blue, etc...)
     */
    // loadSelectedColors(brandName: String, colorSection: String) {



    // }

// }

