import { ChartDataset, ChartOptions } from './../../../node_modules/chart.js/dist/types/index.d';
import { Component } from '@angular/core';
import { EvtService } from 'src/Services/evt.service';
import { MemberService } from 'src/Services/member.service';
import { PubService } from 'src/Services/pub.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  NbMembers:number=0;
  NbArticles:number=0;
  NbEvents:number=0;
  NbTools:number=0;
//--------------------------------------------------

  chartDataLine: ChartDataset[] = [
    {
      // ⤵️ Add these
      label: 'Répartition des évènements par membres',
      data: []
    }
  ];
  chartLabelsLine: string[] = [];
  chartOptionsLine: ChartOptions = {};
//--------------------------------------------------

  chartDataPie: ChartDataset[] = [
    {
      // ⤵️ Add these
      data: []
    }
  ];
  chartLabelsPie: string[] = ['Student','Teacher'];
  chartOptionsPie: ChartOptions = {};
//--------------------------------------------------

  chartDataDoughnut: ChartDataset[] = [
    {
      // ⤵️ Add these
      data: []
    }
  ];
  chartLabelsDoughnut: string[] = ['Sfax','Tunis','Sousse'];
  chartOptionsDoughnut: ChartOptions = {};
//--------------------------------------------------

  chartDataBar: ChartDataset[] = [
    {
      label: 'Nombre d\'évènements par lieu',
      data: []
    }
  ];
  chartLabelsBar: string[] = ['Sfax', 'Tunis', 'Sousse'];
  chartOptionsBar: ChartOptions = {};

  NbStudent: number=0
  NbTeacher: number=0
  NbSfax: number=0
  NbTunis: number=0
  NbSousse: number=0
  Tab: string[]=[]
  tab_nb: number[]=[]
  tab_lieu: string[]=[]
  nbLieu: number[]=[]

  constructor(private MS:MemberService, private ES:EvtService, private PS:PubService){
    this.MS.GetAllMembers().subscribe
    ((res)=>{
      this.NbMembers=res.length
      for(let i=0; i<this.NbMembers; i++){
        if (res[i].type=='Student') this.NbStudent++;
        else this.NbTeacher++;
      }
      for(let j=0;j<this.NbMembers;j++){
        this.Tab.push(res[j].name)
        this.tab_nb.push(res[j].tabEvent.length)
      }
      this.chartLabelsLine=this.Tab;
      // dataline
      this.chartDataLine= [
        {
          label: 'Répartition des évènements par membres',
          data: this.tab_nb
        }
      ];
      //datapie
      this.chartDataPie= [
        {
          // ⤵️ Add these
          data: [this.NbStudent, this.NbTeacher]
        }
      ];
    })
    this.ES.GetAllEvents().subscribe
    ((res)=>{
      this.NbEvents=res.length
      // for (let j=0;j<this.NbEvents; j++){
      //   this.tab_lieu.push(res[j].Lieu)
      // }
      this.tab_lieu=[...new Set(res.map(m=>m.Lieu))]
      for (const Iterator of this.tab_lieu) {
        const count = res.filter(m => m.Lieu === Iterator).length;
        this.nbLieu.push(count);
      }

      this.chartDataBar = [{data: this.nbLieu}];

      for (let i=0;i<this.NbEvents; i++){
        if(res[i].Lieu=='Sfax') this.NbSfax++;
        else if (res[i].Lieu=='Tunis') this.NbTunis++;
        else this.NbSousse++;
      }
      this.chartDataDoughnut= [
        {
          // ⤵️ Add these
          data: [this.NbSfax, this.NbTunis, this.NbSousse]
        }
      ];
    })

    this.PS.getAllArticles().subscribe((res) => {
      this.NbArticles = res.length;
    });
  }


}
