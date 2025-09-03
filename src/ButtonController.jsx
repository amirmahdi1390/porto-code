import React from 'react';

function ButtonController() {
  const sectionChanger = (e) => {
    const card = e.target.closest('.card'); 
    const targetSection = e.target.getAttribute('data-section');


    card.querySelectorAll('.card-section').forEach((section) => {
      section.classList.remove('is-active');
    });
    card.querySelectorAll('.card-buttons button').forEach((btn) => {
      btn.classList.remove('is-active');
    });

    const section = card.querySelector(targetSection);
    section ?
      section.classList.add('is-active')
      :
    e.target.classList.add('is-active');
  };

  return (
    <div className="card-buttons">
      <button data-section="#about" className="is-active" onClick={sectionChanger}>
        ABOUT
      </button>
      <button data-section="#experience" onClick={sectionChanger}>
        EXPERIENCE
      </button>
      <button data-section="#contact" onClick={sectionChanger}>
        CONTACT
      </button>
    </div>
  );
}

export default ButtonController;
