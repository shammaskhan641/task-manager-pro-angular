import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ ADD THIS
  templateUrl: './task-list.html'
})
export class TaskListComponent implements OnInit {

  tasks: any[] = [];
  filter = 'All';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }

  delete(id: number) {
    this.taskService.deleteTask(id);
    this.tasks = this.taskService.getTasks();
  }

  toggle(id: number) {
    this.taskService.toggleTask(id);
  }

  get filteredTasks() {
    if (this.filter === 'All') return this.tasks;
    return this.tasks.filter(t => t.priority === this.filter);
  }
}