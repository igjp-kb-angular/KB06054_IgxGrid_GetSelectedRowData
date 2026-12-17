import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular';

import { DATA } from './customers';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb6054-app1';

  @ViewChild("grid1", { static: true }) public grid1: IgxGridComponent;

  public data1: any[];
  public selectedRowData: any[];

  constructor() {}

  ngOnInit(): void {
    this.data1 = DATA;
    this.selectedRowData = [];
  }

  public getSelectedRowData(): void {
    this.selectedRowData = [];
    const selectedRows = this.grid1.selectedRows;
    if(selectedRows.length > 0){
      selectedRows.forEach(element => {
        this.selectedRowData.push(this.grid1.getRowData(element));
      });
    }
  }
}