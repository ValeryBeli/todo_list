import { AbstractComponent } from '../framework/view/abstract-component.js';

function createTaskAddTemplate() {
  return `
    <form>
      <h2>Новая задача</h2> 
      <input type="text" placeholder="Название задачи...">
      <button type="submit" class="add_button">+ Добавить</button>
    </form>
  `;
}

export default class TaskAdd extends AbstractComponent {
  get template() {
    return createTaskAddTemplate();
  }
  
}