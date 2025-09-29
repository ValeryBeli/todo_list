import {createElement} from '../framework/render.js'; 


function createHeaderComponentTemplate() {
    return (
      `<li>Выучить JS</li>`
    );
}

export default class Task {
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
