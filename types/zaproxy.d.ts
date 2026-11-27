// Khai báo type tối thiểu cho gói "zaproxy" (gói này không kèm type, và không có @types/zaproxy).
// Chỉ khai báo những hàm đang dùng; cần thêm hàm nào thì bổ sung vào đây.
declare module "zaproxy" {
  interface ZapOptions {
    apiKey?: string;
    proxy?: { host: string; port: number; protocol?: string };
  }

  interface Spider {
    scan(args: { url: string; maxChildren?: number; recurse?: boolean; contextName?: string; subtreeOnly?: boolean }): Promise<{ scan: string }>;
    status(args: { scanId: string }): Promise<{ status: string }>;
    results(args: { scanId: string }): Promise<{ results: string[] }>;
  }

  interface AjaxSpider {
    scan(args: { url: string; inScope?: boolean; contextName?: string; subtreeOnly?: boolean }): Promise<{ Result: string }>;
    status(): Promise<{ status: "running" | "stopped" }>;
    results(args?: { start?: number; count?: number }): Promise<{ results: unknown[] }>;
  }

  interface Core {
    urls(args?: { baseurl?: string }): Promise<{ urls: string[] }>;
  }

  class ZapClient {
    constructor(options: ZapOptions);
    spider: Spider;
    ajaxSpider: AjaxSpider;
    core: Core;
    // Các module khác (ascan, alert, reports, ...) chưa khai báo type
    [module: string]: any;
  }

  export = ZapClient;
}
