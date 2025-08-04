import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Member } from 'src/Modeles/Member';
import { MemberService } from 'src/Services/member.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  displayedColumns: string[] = ['1', '2', '3', '4','5','6'];

  //injection de dependances: mécanisme qui permet d'utiliser un service dans un composant
  constructor (private MS:MemberService, private dialog:MatDialog){
  }
  dataSource:Member[]=[]
  ngOnInit() // se charge avant le constructeur
  {//appeler le service (GetAllMembers)
    this.MS.GetAllMembers().subscribe((a)=>{
      this.dataSource=a;
    })
  }
  delete(id:string){
    //1. lancer la boite
    let dialogRef = this.dialog.open(ConfirmDialogComponent, {
      height: '200px',
      width: '300px',
    });
    //2. attendre le clique de user, tester
    dialogRef.afterClosed().subscribe(result => {
      if(result){
        this.MS.deleteMemberById(id).subscribe(()=>{
          this.MS.GetAllMembers().subscribe((a)=>{
            this.dataSource=a;
          })
        })
      }
    });
  }
}
