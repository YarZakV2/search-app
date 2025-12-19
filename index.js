import './css/styles.css';
import resultTemplate from './templates/result.hbs';
const data = {
  title: 'Hello',
  description: 'Parcel + Handlebars works',
};

document
  .querySelector('.results')
  .insertAdjacentHTML('beforeend', resultTemplate(data));
