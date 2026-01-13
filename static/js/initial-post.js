const ctx = document.getElementById('simple-chart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Keeping things simple', 'Overanalyzing everything'],
    datasets: [{
      label: '# of Articles Written',
      data: [1, 0],
      borderWidth: 2
    }]
  },
  options: {
    scales: {
    y: {
        beginAtZero: true,
        ticks: {
          min: 0,
          max: 1,
          stepSize: 1
        }
      }
    }
  }
});
