import {createElement} from '../framework/render.js'; 

function createHeaderComponentTemplate() {
    return (
        `<form>
            <h2>Новая задача</h2> 
            <input type="text" placeholder="Название задачи...">
            <button type="submit" class="add_button">+ Добавить</button>
        </form>`
    );
}

export default class TaskAdd {
  getTemplate() {
    return createHeaderComponentTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
