const dotClasses = {
  base: 'carousel_dot',
  selected: 'carousel_dot_current'
};

const makeDotButton = (slideIndex, onSelect) => {
  const button = document.createElement('button');

  button.className = dotClasses.base;
  button.type = 'button';
  button.addEventListener('click', () => onSelect(slideIndex), false);

  return button;
};

export const attachReviewDots = (carousel, dotsElement) => {
  let buttons = [];

  const drawDots = () => {
    const fragment = document.createDocumentFragment();

    buttons = carousel.scrollSnapList().map((_, index) => (
      makeDotButton(index, (targetIndex) => carousel.scrollTo(targetIndex))
    ));
    buttons.forEach((button) => fragment.append(button));

    dotsElement.replaceChildren(fragment);
  };

  const highlightActiveDot = () => {
    const activeIndex = carousel.selectedScrollSnap();

    buttons.forEach((button, index) => {
      button.classList.toggle(dotClasses.selected, index === activeIndex);
    });
  };

  drawDots();
  highlightActiveDot();

  carousel
    .on('reInit', drawDots)
    .on('reInit', highlightActiveDot)
    .on('select', highlightActiveDot);
};
