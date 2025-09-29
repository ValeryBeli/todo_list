import HeaderComponent from './view/header-component.js';
import TaskAdd from './view/task-add.js';
import Tasks from './view/tasks.js';
import TaskList from './view/task-list.js';
import Task from './view/task.js';
import {render, RenderPosition} from './framework/render.js';

const bodyContainer = document.querySelector('.app');
const formContainer = document.querySelector('.add-task')
const boardContainer = document.querySelector('.taskboard');
const tasksComponent = new Tasks;

render(new HeaderComponent(), bodyContainer, RenderPosition.AFTERBEGIN);
render(new TaskAdd(), formContainer);
render(tasksComponent, boardContainer);
for (let i = 0; i < 4; i++) {
    const taskList = new TaskList();
    render(taskList, tasksComponent.getElement());
    const taskListContainer = taskList.getElement().querySelector('.task_list');
    for (let j = 0; j < 3; j++) {
        render(new Task(), taskListContainer);
    }
}