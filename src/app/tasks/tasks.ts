import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {

  tasks: Task[] = [];
  newTask: Task = {};

  constructor(private tasksService: TasksService) {
  }

  ngOnInit(): void {
    this.tasksService.index(false).subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  addTask(): void {
    this.newTask.completed = false;
    this.newTask.archived = false;

    this.tasksService.post(this.newTask).subscribe(() => {
      this.newTask = {};
      this.ngOnInit();
    });
  }

  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe();
  }

  archiveCompleted(): void {
    const completed = this.tasks.filter(task => task.completed);

    forkJoin(
      completed.map(task => {
        task.archived = true;
        return this.tasksService.put(task);
      })
    ).subscribe(() => {
      this.ngOnInit();
    });
  }
}