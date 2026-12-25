const IMG = {
  bed: document.querySelector('.room img').src,
  ugol: 'assets/img/photos/sofa-corner.jpg',
  din: 'assets/img/photos/dining.jpg',
  chair: 'assets/img/photos/armchair.jpg',
  dark: 'assets/img/photos/armchair-office.jpg',
  tv: 'assets/img/photos/tv-stand.jpg',
  grey: 'assets/img/photos/armchair-grey.jpg',
  tab: 'assets/img/photos/coffee-table.jpg',
};
document.querySelectorAll('[data-bed]').forEach((i) => (i.src = IMG.bed));
