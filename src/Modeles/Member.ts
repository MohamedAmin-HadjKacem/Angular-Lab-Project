import { Evt } from "./Evt"

export interface Member
{
  idMember: string,
  cin: string,
  name: string,
  type: string,
  createdDate: string
  tabEvent: Evt[]
}
