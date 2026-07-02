import app from '../app.js';

const routes = [];

app._router?.stack?.forEach((middleware) => {
  if (middleware.route) {
    routes.push(`${Object.keys(middleware.route.methods).join(',').toUpperCase()} ${middleware.route.path}`);
  }
});

console.log('EdgeTwin backend route registration loaded.');
console.log(routes.join('\n'));
