import EmblaCarousel from 'embla-carousel';
import { attachReviewDots } from './carousel-dots.js';
import { attachReviewNavigation } from './carousel-nav.js';

const reviewCarouselConfig = {
  loop: true
};

const reviewSection = document.querySelector('.reviews_carousel');

if (reviewSection) {
  const viewport = reviewSection.querySelector('.reviews_viewport');
  const controls = {
    previous: reviewSection.querySelector('.carousel_prev'),
    next: reviewSection.querySelector('.carousel_next')
  };
  const dots = reviewSection.querySelector('.carousel_dots');

  const reviewCarousel = EmblaCarousel(viewport, reviewCarouselConfig);

  attachReviewNavigation(reviewCarousel, controls);
  attachReviewDots(reviewCarousel, dots);
}
