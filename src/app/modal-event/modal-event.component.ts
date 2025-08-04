import { Component, Inject, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {MatDatepickerModule} from '@angular/material/datepicker';


@Component({
  selector: 'app-modal-evt',
  templateUrl: './modal-event.component.html',
  styleUrls: ['./modal-event.component.css']
})
export class ModalEvtComponent{

  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });
  
  //reception des données de EvtComponent
  form!: FormGroup;
  //forçage de type bech iwali boite
  constructor( private dialogRef: MatDialogRef<ModalEvtComponent>, @Inject (MAT_DIALOG_DATA) data:any) {
    if(data){
      console.log("Données reçus par la boite", data)
      this.form = new FormGroup({
        titre: new FormControl(data.titre), //eli fel html (FormControlName)bech yetsab f titre hetha
        dateDebut: new FormControl(data.dateDebut),
        dateFin: new FormControl(data.dateFin),
        Lieu: new FormControl(data.Lieu),
      })
    }else {//create
      this.form = new FormGroup({
        titre: new FormControl(null), //eli fel html (FormControlName)bech yetsab f titre hetha
        dateDebut: new FormControl(null),
        dateFin: new FormControl(null),
        Lieu: new FormControl(null),
      })
    }
  }

  save() {
    this.dialogRef.close(this.form.value);
    console.log(this.form.value);
    //appler la fonction addEventdu service EventService
    //GetAllEvents pour afficher le tableau mis à jour
}

close() {
    this.dialogRef.close();
}
}
