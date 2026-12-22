const renderScores = (scores) => {
  const scoresList = document.getElementById('scores-list');
  scoresList.innerHTML = '';

  scores.forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = `${entry.user}: ${entry.score}`;
    scoresList.appendChild(li);
  });
};

export default renderScores;
