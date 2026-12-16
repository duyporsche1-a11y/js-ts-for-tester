let BASE_URL = 0;

let baseUrl = BASE_URL ?? "https://default.example.com";
console.log(`Môi trường test: ${baseUrl}`);

baseUrl = BASE_URL || "https://default.example.com";
console.log(`Môi trường test: ${baseUrl}`);