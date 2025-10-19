import { AbstractComponent } from '../framework/view/abstract-component.js';

function createTaskAddTemplate() {
  return `
    <form>
      <h2>Новая задача</h2> 
      <input type="text" id="add-task" placeholder="Название задачи..." required>
      <button type="submit" class="add_button">+ Добавить</button>
    </form>
  `;
}

export default class TaskAdd extends AbstractComponent {
  #handleClick = null;

  constructor({ onClick }) {
    super();
    this.#handleClick = onClick;
    this.element.addEventListener('submit', this.#clickHandler);
  }

  get template() {
    return createTaskAddTemplate();
  }

  #clickHandler = (evt) => {
    evt.preventDefault();
    this.#handleClick();
  };
}