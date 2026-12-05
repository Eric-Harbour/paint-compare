import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HttpClient} from '@angular/common/http'
import { arrayBuffer } from 'stream/consumers';
import { reqHandler } from '../../../server';
import {Observable} from "rxjs";

@Component({
  imports: [RouterOutlet],
  selector: 'app-colors-page',
  styleUrl: './colors-page.css',
  templateUrl: './colors-page.html',
})
export class ColorsPage{
  constructor(private http: HttpClient) {};
  //private request = new HttpClient()

  public loadAllColors(){
    // request.get('127.0.0.1:3000/api/colors').subscribe((data: JSON) => {
    //   console.log("Data returned");
    // });
    this.http.get(':3000/api/colors').subscribe((data) => {
      console.log(data);
      return data;
    });
  }
  ngOnInit() {
    this.loadAllColors();
  }
}
