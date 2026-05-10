const controlClasses = {
  disabled: 'carousel_arrow_disabled'
};

const updateControlState = (button, canMove) => {
  button.classList.toggle(controlClasses.disabled, !canMove);
};

export const attachReviewNavigation = (carousel, controls) => {
  const refreshControls = () => {
    updateControlState(controls.previous, carousel.canScrollPrev());
    updateControlState(controls.next, carousel.canScrollNext());
  };

  controls.previous.addEventListener('click', () => carousel.scrollPrev(), false);
  controls.next.addEventListener('click', () => carousel.scrollNext(), false);

  refreshControls();
  carousel
    .on('select', refreshControls)
    .on('reInit', refreshControls);
};
