/* ======================================
   Wellness Dashboard JavaScript
   ====================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initMoodSelector();
    initStressSlider();
    initWeeklyChart();
});

/* ======================================
   Mood Selection Module
   ====================================== */
const MoodSelector = {
    moodButtons: null,
    moodInput: null,

    init() {
        this.moodButtons = document.querySelectorAll('.mood-item');
        this.moodInput = document.getElementById('moodInput');

        if (!this.moodButtons.length || !this.moodInput) return;

        this.attachEventListeners();
    },

    attachEventListeners() {
        this.moodButtons.forEach(button => {
            // Click event
            button.addEventListener('click', (e) => {
                this.selectMood(button);
            });

            // Keyboard support (Enter/Space)
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectMood(button);
                }
            });
        });
    },

    selectMood(selectedButton) {
        const mood = selectedButton.dataset.mood;

        // Remove 'selected' class from all buttons
        this.moodButtons.forEach(btn => btn.classList.remove('selected'));

        // Add 'selected' class to clicked button
        selectedButton.classList.add('selected');

        // Update hidden input
        this.moodInput.value = mood;

        // Update frequent mood display
        this.updateFrequentMood(mood);

        // Optional: Auto-submit form or send AJAX request
        // this.submitMood(mood);

        console.log(`Mood selected: ${mood}`);
    },

    updateFrequentMood(mood) {
        const frequentMoodEl = document.getElementById('frequentMood');
        if (frequentMoodEl) {
            frequentMoodEl.textContent = mood;
        }
    },

    submitMood(mood) {
        // Uncomment and modify for AJAX submission
        /*
        fetch('/save_mood', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mood: mood })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Mood saved:', data);
            // Show success message
        })
        .catch(error => {
            console.error('Error saving mood:', error);
            // Show error message
        });
        */
    }
};

/* ======================================
   Stress Slider Module
   ====================================== */
const StressSlider = {
    slider: null,
    valueDisplay: null,

    init() {
        this.slider = document.getElementById('stressSlider');
        this.valueDisplay = document.getElementById('stressValue');

        if (!this.slider || !this.valueDisplay) return;

        this.attachEventListeners();
    },

    attachEventListeners() {
        this.slider.addEventListener('input', (e) => {
            this.updateValue(e.target.value);
        });

        this.slider.addEventListener('change', (e) => {
            this.saveStressLevel(e.target.value);
        });
    },

    updateValue(value) {
        this.valueDisplay.textContent = value;
        this.slider.setAttribute('aria-valuenow', value);
    },

    saveStressLevel(value) {
        // Uncomment and modify for AJAX submission
        /*
        fetch('/save_stress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ stress_level: value })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Stress level saved:', data);
        })
        .catch(error => {
            console.error('Error saving stress level:', error);
        });
        */
        console.log(`Stress level saved: ${value}`);
    }
};

/* ======================================
   Weekly Chart Module
   ====================================== */
const WeeklyChart = {
    chart: null,

    init() {
        const canvas = document.getElementById('weeklyChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        this.createChart(ctx);
    },

    createChart(ctx) {
        // Chart data - in production, this should come from backend
        const chartData = [16, 12, 9, 17, 11, 4, 6];
        const chartLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        // Colors matching different mood levels
        const backgroundColors = [
            '#2f6b32', // Sun - Dark Green
            '#558b2f', // Mon - Medium Green
            '#f7df72', // Tue - Yellow
            '#f7962d', // Wed - Orange
            '#b8d9ea', // Thu - Light Blue
            '#6e8f40', // Fri - Olive Green
            '#9bcf6b'  // Sat - Light Green
        ];

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: chartLabels,
                datasets: [{
                    data: chartData,
                    backgroundColor: backgroundColors,
                    borderRadius: 8,
                    barPercentage: 0.7,
                    categoryPercentage: 0.8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 0,
                        max: 20,
                        ticks: {
                            stepSize: 5,
                            callback: (value) => value,
                            font: {
                                size: 12
                            }
                        },
                        grid: {
                            color: '#e0e0e0',
                            lineWidth: 1
                        },
                        border: {
                            display: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        border: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return `Mood Score: ${context.parsed.y}`;
                            }
                        }
                    }
                }
            }
        });
    },

    updateChart(newData) {
        if (!this.chart) return;

        this.chart.data.datasets[0].data = newData;
        this.chart.update();
    }
};

/* ======================================
   Initialization Functions
   ====================================== */
function initMoodSelector() {
    MoodSelector.init();
}

function initStressSlider() {
    StressSlider.init();
}

function initWeeklyChart() {
    WeeklyChart.init();
}

/* ======================================
   Utility Functions
   ====================================== */
const Utils = {
    // Format date for display
    formatDate(date) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },

    // Show notification (you can expand this)
    showNotification(message, type = 'success') {
        console.log(`[${type.toUpperCase()}] ${message}`);
        // Implement toast notification here
    },

    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

/* ======================================
   Export for testing (optional)
   ====================================== */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MoodSelector,
        StressSlider,
        WeeklyChart,
        Utils
    };
}