import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Pub } from "src/Modeles/Pub";
import { PubService } from "src/Services/pub.service";


@Component({
  selector: 'app-visibility-pub',
  templateUrl: './pub-visibility.component.html',
  styleUrls: ['./pub-visibility.component.css']
})
export class PubVisibilityComponent {
  pubRec!: Pub;

  constructor(
    private PS: PubService,
    private dialogRef: MatDialogRef<PubVisibilityComponent>,
    @Inject (MAT_DIALOG_DATA) data: any) {
      console.log(data);
      this.PS.getPubById(data).subscribe((pub) => {
        this.pubRec = pub;
      })
    }
}
