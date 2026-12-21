function createUser(index) {
  const id = index + 1;
  const firstName = ['Maya', 'Amir', 'Ava', 'Sam', 'Lena', 'Theo', 'Noah'][index % 7];
  const lastName = ['Chen', 'Ortiz', 'Park', 'Patel', 'Blake'][index % 5];
  const city = ['Seoul', 'Toronto', 'London', 'Osaka'][index % 4];
  const initials = firstName[0] + lastName[0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#dfedff"/><text x="20" y="25" text-anchor="middle" fill="#2159ad" font-family="sans-serif" font-size="14">${initials}</text></svg>`;
  return {
    id,
    firstName,
    lastName,
    city,
    name: firstName + ' ' + lastName,
    avatar: 'data:image/svg+xml,' + encodeURIComponent(svg),
    email: firstName.toLowerCase() + id + '@example.com',
    company: ['Orbit', 'Acorn', 'Contour'][index % 3],
    street: id + ' Lake Street',
    phone: '+1 202 555 ' + (100 + (index % 100)).toString().padStart(4, '0'),
    age: 21 + ((index * 7) % 40),
    amount: 1200 + ((index * 571) % 9000),
    date: '2026-05-' + String(1 + (index % 28)).padStart(2, '0')
  };
}

export function mockUsers(length) {
  return Array.from({ length }, (_, i) => createUser(i));
}
