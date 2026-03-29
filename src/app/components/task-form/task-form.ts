import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],   // ✅ ADD THIS
  templateUrl: './task-form.html'
})
export class TaskFormComponent {

  title = '';
  priority = 'Medium';

  constructor(private taskService: TaskService) {}

  addTask() {
    if (!this.title) return;

    const newTask = {
      id: Date.now(),
      title: this.title,
      priority: this.priority,
      completed: false
    };

    this.taskService.addTask(newTask);
    this.title = '';
  }
}