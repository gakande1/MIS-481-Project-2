// Menu search and category filter
const search = document.querySelector('#search');
const category = document.querySelector('#category');
if (search && category) {
  const cards = [...document.querySelectorAll('#menu-grid article')];
  function filterMenu() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const matches = card.dataset.name.toLowerCase().includes(term) &&
        (category.value === 'All' || card.dataset.category === category.value);
      card.hidden = !matches;
      if (matches) count++;
    });
    document.querySelector('#count').textContent = count ? count + ' drinks found' : 'No matching drinks. Try another search.';
  }
  search.addEventListener('input', filterMenu);
  category.addEventListener('change', filterMenu);
  filterMenu();
}
// Drink Lab: use a small data object and update the DOM on input
const form = document.querySelector('#builder');
if (form) {
  const drinks = {
    brown: {name:'Brown Sugar Milk Tea', price:6.25, color:'#bd865d'},
    matcha: {name:'Matcha Milk Tea', price:6.50, color:'#a8b77d'},
    thai: {name:'Thai Milk Tea', price:6, color:'#d68c46'},
    mango: {name:'Mango Fruit Tea', price:5.75, color:'#efba52'}
  };
  const get = id => document.getElementById(id);
  const boxes = [...form.querySelectorAll('[name=topping]')];
  function updateDrink() {
    const drink = drinks[get('base').value];
    const toppings = boxes.filter(box => box.checked).map(box => box.value);
    const size = get('size').value === '0' ? 'Regular' : 'Large';
    const total = drink.price + Number(get('size').value) + toppings.length * .50;
    get('sweet-value').textContent = get('sweet').value + '%';
    get('total').textContent = '$' + total.toFixed(2);
    get('summary').textContent = [size + ' ' + drink.name, get('sweet').value + '% sweetness', get('ice').value, toppings.join(', ') || 'No toppings'].join(' · ');
    const preview = document.querySelector('.preview');
    preview.querySelector('.liquid').setAttribute('fill', drink.color);
    preview.querySelector('.pearls').style.display = toppings.length ? '' : 'none';
    preview.querySelector('.pearls').setAttribute('fill', toppings.includes('Tapioca pearls') ? '#302019' : toppings.includes('Popping boba') ? '#e58b33' : '#65754e');
    preview.querySelector('.ice').style.opacity = get('ice').value === 'No ice' ? '0' : get('ice').value === 'Less ice' ? '.22' : '.45';
    get('saved').textContent = '';
  }
  form.addEventListener('input', updateDrink);
  form.addEventListener('reset', () => setTimeout(updateDrink, 0));
  get('recommend').addEventListener('click', () => {
    const keys = Object.keys(drinks).filter(key => key !== get('base').value);
    get('base').value = keys[Math.floor(Math.random() * keys.length)];
    get('sweet').value = 50;
    updateDrink();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    get('saved').textContent = 'Demo drink saved for this session: ' + get('summary').textContent + ' — ' + get('total').textContent + '. No order was placed.';
  });
  updateDrink();
}