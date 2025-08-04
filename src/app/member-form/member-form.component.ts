import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit{
  constructor(private MS: MemberService, private router: Router, private activatedRoute: ActivatedRoute){} //injection de dépendances
  form !: FormGroup
  idCourant !: string
  ngOnInit() {
    //1. chercher l'id dans la route active
    this.idCourant= this.activatedRoute.snapshot.params['id'];
    console.log(this.idCourant);
    //2.si id existe => je suis dans edit, sinon dans create
    //getMemberbyId(idCourant)
    //initialiser le formulaire
    if(this.idCourant){
      //je suis dans edit
      this.MS.getMemberById(this.idCourant).subscribe((a)=>{
        this.form= new FormGroup({
          cin : new FormControl(a.cin,[Validators.required]),
          name:new FormControl(a.name,[Validators.required]),
          type: new FormControl(a.type),
          createdDate: new FormControl(a.createdDate)
        })
      }
    )}
    else{
      this.form= new FormGroup({
        cin : new FormControl(null,[Validators.required]),
        name:new FormControl(null,[Validators.required]),
        type: new FormControl(null),
        createdDate: new FormControl(null)
      })
    }
  }

  sub(){
    this.idCourant= this.activatedRoute.snapshot.params['id'];
    if (this.idCourant)
    {
      //je suis dans update
      this.MS.updateMember(this.idCourant, this.form.value).subscribe(()=>{
        //redirection vers la page ""
        this.router.navigate([''])
      })
    }
    else{
    this.MS.addMember(this.form.value).subscribe(()=>{
      //redirection vers la page ""
      this.router.navigate([''])
    })
  }
}
}
