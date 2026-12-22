import { Component, inject, ViewChild, WritableSignal, signal, input } from '@angular/core';
import { ColorService } from '../../../services/color-card/color-card.service'
import { RouterOutlet } from "@angular/router"
import { Color } from "../../../models/color.model"
import { ColorCardDirectiveTs } from './color-card.directive';
import { randomInt } from 'node:crypto';
import { JsonPipe } from '@angular/common';
//import { ColorsPage } from '../colors-page/colors-page.component';
@Component({
  imports: [RouterOutlet, ColorCardDirectiveTs, JsonPipe],
  selector: 'app-color-card',
  styleUrl: './color-card.css',
  template: `
  <body>
    <div [style.background-color]=colorHexCode() class="ColorCardSection" appColorCardDirectiveTs>
        <p id="colorNum">{{colorNum()}}
        <p id="colorName">{{colorName()}}</p>
        <p id="locationNumber">{{location()}}</p>
        <p id="base-interior">{{colorBaseInt()}}</p>
        <p id="base-exterior">{{colorBaseExt()}}</p>
        <p id="tinted-primer">{{tintedPrimer()}}</p>
        <p id="color">{{color() | json}}</p>
    </div>
    <div class="button-div">
        <button (click)="randomColor()">Random</button>
    </div>
</body>
<router-outlet></router-outlet>
`,
})
export class ColorCard {
  //colorHttpClient = inject(ColorHttpClient);
  colorService = inject(ColorService);
  // colorPage = inject(ColorsPage);

  private returnedColorList: Color[] = [];
  public colorCardArray: Color[] = [];

  brand = input();
  colorName = input();
  colorNum = input();
  location = input();
  colorBaseInt = input();
  colorBaseExt = input();
  tintedPrimer = input();
  colorHexCode = input();
  color = input();

  //protected colorList: WritableSignal<Color[]> = signal([]);
  // protected selectedColor: WritableSignal<Color> = signal({
  //   brand: '',
  //   colorNumber: '',
  //   colorName: '',
  //   colorSection: ''
  // });

  // selectedColor: Color = {
  //   // example:
  //   brand: 'Sherwin-Williams',
  //   colorNumber: '6789',
  //   colorName: 'BLUE MOSQUE',
  //   lrvNumber: 17,
  //   lrvDescription: 'DARK',
  //   locationNumber: '167-C6',
  //   tintedPrimer: 'P-6',
  //   limitations: '',
  //   interiorBase: '',
  //   exteriorBase: '',
  //   colorSection: 'BLUE',
  //   isBase: false,
  //   hexCode: '#01810E'
  // };



  // ngOnInit(selectedColor: Color) {
  //   this.colorService.getAllColors().subscribe({
  //     next: (data) => {
  //       // make a call to create the color card, passing the data

  //       // this.returnedColorList = data;
        
  //       // now, for each object within the 'returnedColorList', create a color card object and add to array
  //       // for (let i = 0; i < this.returnedColorList.length; i++) {
  //       //   selectedColor = {
  //       //     brand: this.returnedColorList[i].brand,
  //       //     colorNum: this.returnedColorList[i].colorNum,
  //       //     colorName: this.returnedColorList[i].colorName,
  //       //     colorSection: this.returnedColorList[i].colorSection
  //       //   }
  //       //   this.colorCardArray.push(selectedColor);
  //       //   signal(selectedColor);
  //       // }
        

  //     }
  //   })
  // }

  /**
   * 
   * @param selectedColor 
   * selectedColor contains:
   * colorName, colorNum, location, colorSection
   * 
   * 
   */
  // updateColorCard(selectedColor: Color) {
  //   this.selectedColor = selectedColor;
  // }

  randomColor() {
    var randomID = randomInt(54) + 1;

    /** Call for the backend and return a color card */
    // this.colorService.
  }
}



