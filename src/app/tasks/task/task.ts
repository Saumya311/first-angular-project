import { Component,inject,Input,Output } from '@angular/core';
import { Taskdetails } from './task.model';
import { Card } from "../../shared/card/card";
import { DatePipe  } from '@angular/common';
import { TaskService } from '../task.service';
@Component({
  selector: 'app-task',
  imports: [Card , DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input ({required:true}) task !: Taskdetails;
  //@Output () complete = new EventEmitter<string>();
private taskService = inject(TaskService)

  onCompleteTask(){
    this.taskService.removeTask(this.task.id)
  }
}
