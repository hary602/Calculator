// Calculator functionality
// Wait for DOM to load
window.addEventListener('DOMContentLoaded', function() {
    const display = document.querySelector('.calculator input');
    const buttons = document.querySelectorAll('.buttons button');
    let current = '';
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            const value = btn.textContent;
            if (value === 'AC') {
                current = '';
            } else if (value === 'DEL') {
                current = current.slice(0, -1);
            } else if (value === '=') {
                try {
                    current = eval(current).toString();
                } catch {
                    current = 'Error';
                }
            } else {
                if (current === 'Error') current = '';
                current += value;
            }
            display.value = current;
        });
    });
});
