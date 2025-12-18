// ===== ALPINE КОМПОНЕНТ =====
document.addEventListener('alpine:init', () =>
    Alpine.data('horoscopeApp', () => ({
        // Снежинки и гирлянды
        snowflakes: [],
        garlandColors: [
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'red',
            'green',
            'blue',
            'yellow',
            'pink',
            'red',
            'green',
            'red',
            'green',
            'blue',
        ],

        // Инициализация
        init() {
            this.generateSnowflakes();
        },

        // Генерация снежинок
        generateSnowflakes() {
            const count = 35;
            for (let i = 0; i < count; i++) {
                const size = Math.random() * 28 + 12;
                const left = Math.random() * 100;
                const duration = Math.random() * 8 + 10;
                const rotation = Math.random() * 360;
                const opacity = 0.4 + Math.random() * 0.6;
                const delay = -(Math.random() * duration);

                this.snowflakes.push({
                    id: i + 1,
                    style: `
                        width: ${size}px;
                        height: ${size}px;
                        left: ${left}%;
                        animation-duration: ${duration}s;
                        animation-delay: ${delay}s;
                        --rotation: ${rotation}deg;
                        opacity: ${opacity};
                    `,
                });
            }
        },
    }))
);
