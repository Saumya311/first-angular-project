import { Component , computed, EventEmitter, Input , input, Output, output} from '@angular/core';
import { required } from '@angular/forms/signals';
import {type UserDetails } from './user.model'
import { Card } from '../shared/card/card';
 
//import { Component, signal, computed } from '@angular/core';
//import { DUMMY_USERS } from '../dummy-users';

//const rendomIndex = Math.floor(Math.random()* DUMMY_USERS.length)
@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})


export class User{
  
@Input ({required:true}) user!:UserDetails; 
@Input ({required: true}) selected !: boolean;
 
//
// @Input({required:true}) avatar!:string ;
// @Input({required:true}) name!:string ;
// @Input ({required: true}) id!:string;
//


@Output() select = new EventEmitter<string>()
//select = output<string>();

get imagepath(){
    return 'users/'+this.user.avatar ;
  }
 onselectUser(){
  this.select.emit(this.user.id);
 }



 
}

//  avatar = input.required<string>();
//  name = input.required<string>();

// imagepath = computed(()=>{
//   return 'users/'+this.avatar() ;
// })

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
