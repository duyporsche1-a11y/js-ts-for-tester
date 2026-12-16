const env = process.env.ENV || "staging";
const configRetries = 0;

let timeout;
switch (env) {
  case "dev":
    timeout = 60000;
    break;
  case "staging":
    timeout = 30000;
    break;
  case "prod":
    timeout = 15000;
    break;
  default:
    console.log(`ENV "${env}" không hợp lệ (chỉ nhận: dev, staging, prod)`);
    process.exit(1);
}

// ?? chỉ dùng mặc định khi null/undefined, nên 0 được giữ nguyên (|| sẽ làm mất 0)
const retries = configRetries ?? 2;

console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
