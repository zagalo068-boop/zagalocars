let cars = [
  {name:"Toyota Corolla", price:10000},
  {name:"Honda Civic", price:12000}
];

function loadCars() {
  const container = document.getElementById('cars');
  container.innerHTML = '';
  cars.forEach(car => {
    const div = document.createElement('div');
    div.className = 'car';
    div.innerHTML = `<h3>${car.name}</h3><p>Price: $${car.price}</p><button onclick="pay('${car.name}')">Buy</button>`;
    container.appendChild(div);
  });
}

function login() { alert("Login successful (demo)"); }

function uploadCar() {
  const name = document.getElementById('carName').value;
  const price = document.getElementById('carPrice').value;
  if(name && price) { cars.push({name, price}); loadCars(); }
}

function pay(car) { alert("Payment successful for " + car); }

loadCars();