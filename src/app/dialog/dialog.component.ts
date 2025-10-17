import { Component, Inject, inject } from '@angular/core';
import { FormGroup,FormBuilder,Validator, Validators } from '@angular/forms';
import { AppService } from '../services/app.service';
import { MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent {


freshnesslist=["brand new","second hand" ,"refurbished"]
ProductForm !:FormGroup;
actionBtn:string="save"
constructor(private formBuilder: FormBuilder ,private api:AppService,
  @Inject(MAT_DIALOG_DATA) public editData:any 
  ,private dialogRef:MatDialogRef<DialogComponent> ){

}

ngOnInit():void{
  this.ProductForm= this.formBuilder.group({
     productName:['',Validators.required],
     category:['',Validators.required],
     freshness:['',Validators.required],
     price:['',Validators.required],
     comment:['',Validators.required],
     

  })

 
console.log('y',this.editData)
  if(this.editData){
    this.actionBtn="update";
    this.ProductForm.controls['productName'].setValue(this.editData.productName)
    this.ProductForm.controls['category'].setValue(this.editData.category)
    this.ProductForm.controls['freshness'].setValue(this.editData.freshness)
    this.ProductForm.controls['price'].setValue(this.editData.price)
    this.ProductForm.controls['comment'].setValue(this.editData.comment)
    // this.ProductForm.controls['date'].setValue(this.editData.data)
  }
}


// addproduct(){
//   console.log('u',this.ProductForm.value)
//  if(!this.editData){
//    if(this.ProductForm.valid){
//     this.api.postproduct(this.ProductForm.value).subscribe({
//       next:(res)=>{
//         alert("product added successfully")
//         this.ProductForm.reset()
//         this.dialogRef.close()
//       },
//       error:()=>{
//         alert("error while adding the product")
//       }
//     })
//   }else{
//     console.log('naja',this.editData)
//     // this.updateproduct()
//      this.api.putproduct(this.ProductForm.value,this.editData.id).subscribe({
//       next:(res)=>{
//         alert("product updated successfully")
//         this.ProductForm.reset()
//         this.dialogRef.close('update')
//       },
//       error:()=>{
//         alert("error while updating the record")
//       }
//     })
//   }
  
//  }
 
// }


saveProduct() {
  console.log('Form Value:', this.ProductForm.value);

  if (this.ProductForm.valid) {
    const productObservable = this.editData
      ? this.api.putproduct(this.ProductForm.value, this.editData.id)
      : this.api.postproduct(this.ProductForm.value);

    productObservable.subscribe({
      next: (res) => {
        const action = this.editData ? 'updated' : 'added';
        alert(`Product ${action} successfully`);
        this.ProductForm.reset();
        this.dialogRef.close(this.editData ? 'update' : 'add');
      },
      error: () => {
        alert(`Error while ${this.editData ? 'updating' : 'adding'} the product`);
      }
    });
  } else {
    alert('Please fill in all required fields');
  }
}




  // updateproduct() {
  //   this.api.putproduct(this.ProductForm.value,this.editData.id).subscribe({
  //     next:(res)=>{
  //       alert("product updated successfully")
  //       this.ProductForm.reset()
  //       this.dialogRef.close('update')
  //     },
  //     error:()=>{
  //       alert("error while updating the record")
  //     }
  //   })
  // }

}
