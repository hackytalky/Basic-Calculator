  let calculation = JSON.parse(localStorage.getItem('calculation')) || '';

    // Display calculator value
    function showNum() {
      document.querySelector('.js-total').textContent = calculation;
    }

    // Update calculator
    function updateCalculator(ops) {

      calculation += ops;

      localStorage.setItem('calculation', JSON.stringify(calculation));

      showNum();

      console.log(calculation);

    }

    // Calculate result
    function calculateResult() {

      try {
        calculation = String(eval(calculation));

        localStorage.setItem('calculation', JSON.stringify(calculation));

        showNum();

        console.log(calculation);

      } catch (error) {
        alert('Invalid calculation!');
      }

    }

    // Clear calculator
    function clearCalculator() {

      calculation = '';

      localStorage.setItem('calculation', JSON.stringify(calculation));

      showNum();

      console.log('Calculator cleared.');

    }

    // Display saved calculation when page loads
    showNum();

    
