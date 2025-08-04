import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Modeles/Member';

@Injectable({
  providedIn: 'root'
})
// @Injectable est un décorateur qui permet d'injecter le service dans un composant ou dans un autre service
export class MemberService {
  constructor( private http:HttpClient){}
  GetAllMembers(): Observable<Member[]>
  {
    //envoyer une requete http en mode GET vers le backend
    return this.http.get<Member[]>('http://localhost:3000/members');
  }

  addMember(x:Member) : Observable<void>
  {
    return this.http.post<void>('http://localhost:3000/members',x)
  }

  deleteMemberById(id:string): Observable<void>
  {
    return this.http.delete<void>(`http://localhost:3000/members/${id}`)
  }

  editMember(id:string): Observable<void>
  {
    return this.http.delete<void>(`http://localhost:3000/members/${id}/edit`)
  }

  getMemberById(idCourant:String): Observable<Member>
  {
    return this.http.get<Member>(`http://localhost:3000/members/${idCourant}`)
  }
  updateMember(idCourant:String, member:Member): Observable<Member>
  {
    return this.http.put<Member>(`http://localhost:3000/members/${idCourant}`, member)
  }
}
