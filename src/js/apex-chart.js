options = {
  chart: {
    type: 'bar'
  },
  series: [{
    name: 'Number of Visitors',
    data: [{
      x: 'Jan',
      y: 300
    }, {
      x: 'Feb',
      y: 400
    }, {
      x: 'Mar',
      y: 390
    }, {
      x: 'Apr',
      y: 490
    }, {
      x: 'May',
      y: 580
    }, {
      x: 'Jun',
      y: 750
    }, {
      x: 'Jul',
      y: 530
    }, {
      x: 'Aug',
      y: 290
    }, {
      x: 'Sep',
      y: 650
    }, {
      x: 'Oct',
      y: 450
    }, {
      x: 'Nov',
      y: 590
    }, {
      x: 'Dec',
      y: 300
    },]
  }],
  colors: ['#F65867']
}

var chart = new ApexCharts(document.querySelector("#chart"), options);

chart.render();