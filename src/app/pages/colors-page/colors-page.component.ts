import { Component, OnInit, inject, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http'
import { ColorService } from '../../services/color-card/color-card.service'
import {Observable} from "rxjs"
import { Color } from '../../models/color.model'
import { JsonPipe } from '@angular/common';
// import { arrayBuffer } from 'stream/consumers';
// import { reqHandler } from '../../../server';
// import {Observable} from "rxjs";

@Component({
  imports: [JsonPipe],
  selector: 'app-colors-page',
  styleUrl: './colors-page.css',
  templateUrl: './colors-page.html',
})
export class ColorsPage{
  constructor(private http: HttpClient) {};
  colorService = inject(ColorService);
  
  // Following makes colorList read-only on the front end so user cannot make changes to the data
  protected readonly _colorList: WritableSignal<Color[]> = signal([]);
  readonly colorList = this._colorList.asReadonly();


  //private request = new HttpClient()

  /**
   * Use on page colors page load to pull all colors
   */


  public loadAllColors(){
    this.colorService.getAllColors().subscribe({
      next: (data) => {
        this._colorList.set(data);
        signal(this._colorList);
        console.log('component color list: ', this.colorList);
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
