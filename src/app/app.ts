import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from './dummy-users';
import { Tasks } from "./tasks/tasks";
//import { DUMMY_Task } from './dummy-task';
@Component({
  selector: 'app-root',
  imports: [Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
}) 
export class App  {
 protected readonly title = signal('first-angular-app');
user = DUMMY_USERS;
selectedUserId ?: string;

get selectedUser ()
{
  return this.user.find((user)=> user.id === this.selectedUserId)!;
}



onSelectUser(id: string){
  this.selectedUserId =id;
}
}


