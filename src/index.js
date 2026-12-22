import './style.css';
import renderScores from './modules/renderScores.js';

const initialScores = [
  { user: 'Name', score: 100 },
  { user: 'Name', score: 20 },
  { user: 'Name', score: 50 },
  { user: 'Name', score: 78 },
  { user: 'Name', score: 125 },
];

document.addEventListener('DOMContentLoaded', () => {
  renderScores(initialScores);
});
