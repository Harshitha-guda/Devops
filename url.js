const url = require("url");

const myURL = new URL("https://example.com:8080/path/name?user=admin&id=10");

console.log("Host:", myURL.host);
console.log("Pathname:", myURL.pathname);
console.log("Search Params:", myURL.searchParams.get("user"));