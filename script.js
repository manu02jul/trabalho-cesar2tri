const ctx = document.getElementById('lineChart');

new Chart(ctx, {
    type: 'line',

    data: {
        labels: [
            '2016',
            '2017',
            '2018',
            '2019',
            '2020',
            '2021',
            '2022',
            '2023',
            '2024',
            '2025'
        ],

        datasets: [{
            label: 'Enfermagem',
            data: [
                15.9,
                22.7,
                14.9,
                22.5,
                5.0,
                12.0,
                16.0,
                13.9,
                13.7,
                16,5
            ], 

            borderColor: '#d238f8',
            backgroundColor: '#f238f8',
            borderWidth: 3,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,

        plugins: {
            title: {
                display: true,
                text: 'Concorrência (Candidatos por Vaga)'
            }
        },

        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Ano'
                }
            },

            y: {
                beginAtZero: true,

                title: {
                    display: true,
                    text: 'Candidatos por Vaga'
                }
            }
        }
    }
});