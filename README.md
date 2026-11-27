# SDET-trainee

## 15. Security testing

Dùng [ZAP](https://www.zaproxy.org/) chạy trong Docker để quét (crawl) endpoint của web app. Script Node.js trong [15.security.testing/crawl.endpoint.ts](15.security.testing/crawl.endpoint.ts) điều khiển ZAP qua API và in ra danh sách URL tìm được.

> ⚠️ Chỉ quét hệ thống bạn sở hữu hoặc được cho phép test bằng văn bản. Ưu tiên môi trường staging, không quét production.

### Yêu cầu

- Docker
- Node.js và đã chạy `npm install` ở thư mục gốc của repo

### 1. Khởi động ZAP

```bash
docker run -d --name zap \
  --add-host=host.docker.internal:host-gateway \
  -p 8080:8080 \
  zaproxy/zap-stable zap.sh -daemon -host 0.0.0.0 -port 8080 \
  -config api.disablekey=true \
  -config api.addrs.addr.name=.* \
  -config api.addrs.addr.regex=true
```

| Tham số | Ý nghĩa |
|---|---|
| `-d --name zap` | Chạy ngầm, đặt tên container là `zap` |
| `--add-host=host.docker.internal:host-gateway` | Cho ZAP truy cập app đang chạy trên máy bạn (cần trên Linux) |
| `-p 8080:8080` | Mở API của ZAP ở `localhost:8080` |
| `-daemon` | Chạy không giao diện, chỉ có API |
| `api.disablekey=true` | Tắt API key. **Chỉ dùng trên máy cá nhân** |
| `api.addrs.addr.*` | Cho phép gọi API từ ngoài container |

ZAP mất khoảng 20–30 giây để khởi động. Kiểm tra đã sẵn sàng chưa:

```bash
docker ps --filter name=zap        # STATUS hiện "(healthy)" là được
docker logs --tail 5 zap           # thấy "ZAP is now listening on 0.0.0.0:8080"
```

### 2. Cấu hình URL cần quét

Tạo file `.env` ở thư mục gốc (file này đã nằm trong `.gitignore`):

```env
performance_uri=http://host.docker.internal:3000
```

- App chạy trên máy bạn: dùng `host.docker.internal`, **không** dùng `localhost` (vì `localhost` trong container là chính ZAP).
- App có domain (staging...): ghi thẳng URL, ví dụ `https://staging.example.com`.

### 3. Chạy script

```bash
npx tsx 15.security.testing/crawl.endpoint.ts
```

### Quản lý container

```bash
docker stop zap      # tắt ZAP
docker start zap     # bật lại (giữ nguyên cấu hình, không cần chạy lại docker run)
docker rm -f zap     # xoá hẳn container
```

Nếu gặp lỗi `The container name "/zap" is already in use`, nghĩa là container đã tồn tại: dùng `docker start zap`, hoặc `docker rm -f zap` rồi chạy lại `docker run`.

### Lưu ý

- **Spider tự điền và gửi form** bằng dữ liệu giả. Muốn tắt, thêm vào đầu hàm `main()`:
  ```ts
  await zap.spider.setOptionProcessForm({ Boolean: false });
  await zap.spider.setOptionPostForm({ Boolean: false });
  ```
- **Spider thường chỉ thấy link và form trong HTML**, không thấy các API mà JavaScript gọi (`fetch`/`axios`), nên thường không ra request POST. Để có đủ endpoint, method và body, nên lấy tài liệu OpenAPI/Swagger từ team dev, hoặc ghi lại file HAR từ DevTools trên môi trường staging.
- `core.urls` chỉ trả về URL. Muốn xem đầy đủ method, header, body thì dùng `core.messages`.

### Lỗi thường gặp

| Lỗi | Nguyên nhân / cách xử lý |
|---|---|
| `ECONNREFUSED 127.0.0.1:8080` | ZAP chưa chạy hoặc chưa khởi động xong → kiểm tra `docker ps` |
| `Cannot find module '...'` | Chưa cài thư viện → `npm install` |
| Spider không tìm được URL nào | Sai URL trong `.env`, hoặc dùng `localhost` thay vì `host.docker.internal` |



# Toxiproxy
# 1. Tạo network
docker network create toxi-net

# 2. chạy service thật (upstream)
docker run -d --name quickpizza --network toxi-net ghcr.io/grafana/quickpizza-local:latest

# 3. Chạy toxiproxy
docker run -d --name toxiproxy-test --network toxi-net -p 8474:8474 -p 23333:23333 ghcr.io/shopify/toxiproxy


8474: API điều khiển
23333: Proxy cho quick pizza
26379 proxy cho redis