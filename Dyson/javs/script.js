const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const minusBtn = counter.querySelector('.counter__btn--minus');
  const plusBtn = counter.querySelector('.counter__btn--plus');
  const valueEl = counter.querySelector('.counter__value');

  plusBtn.addEventListener('click', () => {
    let currentValue = Number(valueEl.textContent);
    currentValue += 1;
    valueEl.textContent = currentValue;
    minusBtn.style.color = '#111111';
  });


  minusBtn.addEventListener('click', () => {
    let currentValue = Number(valueEl.textContent);
    if (currentValue > 1) {
      currentValue -= 1;
      valueEl.textContent = currentValue;
    }
    if (currentValue === 1) {
      minusBtn.style.color = '#ababab';
    }
  });
});