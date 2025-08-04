import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'LAB';

  //1. creer la bd.json
  //2. installer le backend (json-server)
  //3. dans MemberComponent => demander les données à partir du service
  //4. MemberService => envoyer une requete en mode GET
  //5. notifier MemberComponent
}
