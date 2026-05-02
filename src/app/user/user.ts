import { Component , Input } from '@angular/core';
//import { Component, signal, computed } from '@angular/core';
//import { DUMMY_USERS } from '../dummy-users';

//const rendomIndex = Math.floor(Math.random()* DUMMY_USERS.length)
@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User{
@Input() avatar!:string ;
@Input() name!:string ;
 
get imagepath(){
    return 'users/'+this.avatar ;
  }
  onselectUser(){}
}






// export class User {
//  // selectedUser= signal(DUMMY_USERS[0]);

//   //imagepath = computed(()=> 'users/'+this.selectedUser().avatar )
//   // get imagepath(){
//   //   return 'users/'+this.selectedUser.avatar 
//   // }


//   onselectUser(){
//      //const rendomIndex = Math.floor(Math.random()* DUMMY_USERS.length)
//       //this.selectedUser.set(DUMMY_USERS[rendomIndex]);
//   }
// }
