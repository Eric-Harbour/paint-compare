import { Component, OnInit, inject, Signal, signal, WritableSignal, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http'
import { ColorService } from '../../services/color-card/color-card.service'
import {Observable} from "rxjs"
import { Color } from '../../models/color.model'
import { JsonPipe } from '@angular/common';
import { ColorCard } from './color-card/color-card.component';

@Component({
  imports: [JsonPipe, ColorCard],
  selector: 'app-colors-page',
  styleUrl: './colors-page.css',
  templateUrl: './colors-page.html',
})
export class ColorsPage{
  constructor(private http: HttpClient) {};
  colorService = inject(ColorService);
  
  // Following makes colorList read-only on the front end so user cannot make changes to the data
  protected colorList: WritableSignal<Color[]> = signal([]);

  // use these to fill the color card

  /**
   * Use on page colors page load to pull all colors
   */


  public loadAllColors(){
    this.colorService.getAllColors().subscribe({
      next: (data) => {
        // make a call to create the color card, passing the data

        this.colorList.set(data);
        signal(this.colorList);

      }
    })
    // this.colorService.getAllColors().subscribe({
    //     next: (data) => {
    //       console.log("component data: ", data);
    //     },
    //     error: (err: any) => {
    //       console.log("Component error: ", err);
    //     }})
  }
  ngOnInit() {
    this.loadAllColors();
  }
}
