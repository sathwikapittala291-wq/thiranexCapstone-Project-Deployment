import home
from "./pages/home.js";

import productsPage
from "./pages/productsPage.js";

import about
from "./pages/about.js";

const routes = {

"/":home,
"/products":productsPage,
"/about":about

};

export default function(){

const path =
location.hash.slice(1) || "/";

const view =
routes[path];

document
.getElementById("app")
.innerHTML =
view ? view() : "<h2>404</h2>";
}