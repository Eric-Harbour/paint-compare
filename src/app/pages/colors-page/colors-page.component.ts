import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http'
import { ColorService } from '../../services/color-card/color-card.service'
import {Observable} from "rxjs"
import { Color } from '../../models/color.model'
// import { arrayBuffer } from 'stream/consumers';
// import { reqHandler } from '../../../server';
// import {Observable} from "rxjs";

@Component({
  //imports: [RouterOutlet],
  selector: 'app-colors-page',
  styleUrl: './colors-page.css',
  templateUrl: './colors-page.html',
})
export class ColorsPage{
  constructor(private http: HttpClient) {};
  colorService = inject(ColorService);
  private colorList: Color[] = [];
  //private request = new HttpClient()

  /**
   * Use on page colors page load to pull all colors
   */
  public loadAllColors(){
    this.colorService.getAllColors().subscribe({
      next: (data) => {
        this.colorList = data;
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
