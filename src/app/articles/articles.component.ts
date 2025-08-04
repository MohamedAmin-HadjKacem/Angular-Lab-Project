import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Pub } from 'src/Modeles/Pub';
import { PubService } from 'src/Services/pub.service';
import { PubVisibilityComponent } from '../pub-visibility/pub-visibility.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SelectedMemberComponent } from '../selected-member/selected-member.component';

@Component({
  selector: 'app-articles',
  templateUrl: './articles.component.html',
  styleUrls: ['./articles.component.css']
})
export class ArticlesComponent implements OnInit {
  displayedColumns: string[] = ['type', 'titre', 'lieu', 'datePub', 'sourcePDF','actions'];
  dataSource = new MatTableDataSource<Pub>();

  constructor(private PS: PubService, private dialog:MatDialog) {}

  ngOnInit() {
    this.fetchData();
  }

  fetchData(): void {
    this.PS.getAllArticles().subscribe((res) => {
      this.dataSource.data = res;
    });
  }

  open(id:number){
    const dialogConfig= new MatDialogConfig();
    dialogConfig.data=id;
    //lancer la boite et envoyer les donnees
    let dialogRef= this.dialog.open(PubVisibilityComponent,dialogConfig)
  }

  openSelected(idPub:number){
    const dialogConfig= new MatDialogConfig();
    dialogConfig.data=idPub;
    //lancer la boite et envoyer les donnees
    let dialogRef= this.dialog.open(SelectedMemberComponent,dialogConfig)
    // dialogRef.afterClosed().subscribe((idMember)=> this.PS.affectMemberToPub(idMember, idPub))
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
