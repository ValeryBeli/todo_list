import {createElement} from '../framework/render.js'; 


function createHeaderComponentTemplate() {
    return (
        `<div class="column">
          <div class="task_type">Бэклог</div>
          <ul class="task_list"></ul>
        </div>`
        );
}

export default class TaskList {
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
