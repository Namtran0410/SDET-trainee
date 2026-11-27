import ZapClient from "zaproxy";
import dotenv from 'dotenv'
dotenv.config()

const zap = new ZapClient({ proxy: { host: "localhost", port: 8080 } });
const target = process.env.performance_uri as string; // app đang chạy trên máy bạn

async function main() {
  const { scan } = await zap.spider.scan({ url: target });
  let status = "0";
  while (status !== "100") {
    await new Promise((r) => setTimeout(r, 1000));
    ({ status } = await zap.spider.status({ scanId: scan }));
  }

  const { urls } = await zap.core.urls({ baseurl: target });
  console.log(urls);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
