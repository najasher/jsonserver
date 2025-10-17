import { Component, OnInit } from '@angular/core';
import {
  MatDialog,MAT_DIALOG_DATA} from '@angular/material/dialog'

import { from } from 'rxjs';
import { DialogComponent } from './dialog/dialog.component';
import { AppService } from './services/app.service';

import {MatTableDataSource, MatTableModule} from '@angular/material/table';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  displayedColumns: string[] = ['productName', 'category','date','freshness', 'price', 'comment','Action'];
  dataSource!: MatTableDataSource<any>;

 
  title = 'jsonserver';
constructor(private dialog :MatDialog , private api:AppService){}



ngOnInit(): void {
   this.getAllproducts()
}

openDialog(){
     this.dialog.open(DialogComponent, {
      width:'30%'
    }).afterClosed().subscribe(val=>{
    if(val==='save'){
      this.getAllproducts()
    }
   })

  }
   getAllproducts(){
    this.api.getproduct().subscribe({
      next:(res)=>{
        // console.log("r",res)
        this.dataSource=new MatTableDataSource(res)
        
      },
      error:(err)=>{
        alert("error while fetching the records")
      }
    })

    }
deletproduct(id:number){
this.api.deleteproduct(id).subscribe({
  next:(res)=>{
    alert("deleted successfuly")
    this.getAllproducts()
  },
  error:()=>{
    ("error while deleting the product")}
})
}
    editproduct(row:any){ 
      this.dialog.open(DialogComponent,{
       
           width:'30%',
           data:row
         
     

   }).afterClosed().subscribe(val=>{
    if(val==='update'){
      this.getAllproducts
    }
   })
  }

}



  

