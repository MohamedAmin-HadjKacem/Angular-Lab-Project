import { Component, Inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PubService } from '../../Services/pub.service';
import { Member } from 'src/Modeles/Member';
import { MemberService } from 'src/Services/member.service';

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-selected-member',
  templateUrl: './selected-member.component.html',
  styleUrls: ['./selected-member.component.css']
})
export class SelectedMemberComponent {
  tab_member:Member[]=[]
  constructor(private PS:PubService ,private dialogRef: MatDialogRef<SelectedMemberComponent>, private MS:MemberService, @Inject(MAT_DIALOG_DATA) data: any){
    this.MS.GetAllMembers().subscribe((res)=>{this.tab_member=res})
  }

  selectedValue!: string;
}
