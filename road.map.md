# Senior SDET Roadmap

> Cấu trúc: **Cha** (`##` đề mục lớn) → **Con** (`###` chủ đề) → **Cháu** (checkbox nội dung cụ thể)
>
> Mức ưu tiên:
> - **P0 — Bắt buộc**: gần như mọi buổi phỏng vấn Senior SDET đều hỏi
> - **P1 — JD senior thường yêu cầu**: tạo khác biệt giữa Mid và Senior
> - **P2 — Lợi thế**: tùy domain / hướng lên Lead–Architect

## Mục lục

| # | Đề mục | Ưu tiên |
|---|---|---|
| 1 | Lập trình & thiết kế code | P0 |
| 2 | Test design & test strategy | P0 |
| 3 | UI automation | P0 |
| 4 | API testing | P0 |
| 5 | Framework architecture | P0 |
| 6 | CI/CD & Git | P0 |
| 7 | SQL & backend | P0 |
| 8 | Mentoring & code review | P0 |
| 9 | Docker & cloud cơ bản | P1 |
| 10 | Performance testing | P1 |
| 11 | Microservices & contract testing | P1 |
| 11.5 | Concurrency & data consistency | P1 |
| 12 | Resilience testing (Fault Injection) | P1 |
| 13 | Observability | P1 |
| 14 | AI-assisted testing & AI system testing | P1 |
| 15 | Security testing (OWASP API) | P2 |
| 16 | SLO/SLI & quality metrics | P2 |
| 17 | Chaos engineering | P2 |
| 18 | Mobile, accessibility, visual testing | P2 |

---

## 1. Lập trình & thiết kế code — P0

### 1.1 TypeScript / JavaScript chuyên sâu
- [ ] Type system: union, intersection, literal types, type narrowing, type guards
- [ ] Generics: generic function/class, constraint (`extends`), default type
- [ ] Utility types: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, mapped & conditional types
- [ ] Async: Promise, async/await, `Promise.all/allSettled/race`, event loop, microtask vs macrotask
- [ ] Module system: ESM vs CommonJS, `tsconfig` (target, module, paths, strict)
- [ ] Error handling: custom error class, error propagation trong async

### 1.2 Python
- [ ] Typing (type hints, `dataclass`, `Protocol`)
- [ ] pytest: fixture, scope, parametrize, conftest, plugin
- [ ] Quản lý môi trường: venv / poetry / uv
- [ ] Async cơ bản: `asyncio`

### 1.3 OOP & SOLID
- [ ] 4 tính chất OOP: encapsulation, inheritance, polymorphism, abstraction
- [ ] Composition over inheritance
- [ ] SOLID: SRP, OCP, LSP, ISP, DIP — ví dụ áp dụng trong test framework

### 1.4 Design patterns trong test automation
- [ ] Creational: Factory, Builder (test data), Singleton (config)
- [ ] Structural: Facade (business flow), Adapter (wrap thư viện), Decorator
- [ ] Behavioral: Strategy (đổi môi trường/driver), Template Method, Chain of Responsibility
- [ ] Test-specific: Page Object, Screenplay, Fluent Interface, Object Mother

### 1.5 Clean code & tooling
- [ ] Naming, function nhỏ, DRY vs DAMP trong test
- [ ] ESLint / Prettier / Ruff, pre-commit hook
- [ ] Debug: breakpoint, VSCode debugger, đọc stack trace

### 1.6 Nền tảng CS cần cho SDET
- [ ] Data structures cơ bản: array, map/set, queue, stack
- [ ] Độ phức tạp thuật toán (Big-O) ở mức đọc hiểu
- [ ] HTTP, TCP, DNS, TLS ở mức hiểu luồng
- [ ] Linux & shell: process, pipe, grep/awk/sed, permission

---

## 2. Test design & test strategy — P0

### 2.1 Kỹ thuật thiết kế test (black-box)
- [ ] Equivalence Partitioning
- [ ] Boundary Value Analysis
- [ ] Decision Table
- [ ] State Transition
- [ ] Pairwise / combinatorial testing
- [ ] Use case / scenario-based testing
- [ ] Error guessing & exploratory testing (session-based)

### 2.2 Kỹ thuật white-box (mức hiểu)
- [ ] Statement / branch / condition coverage
- [ ] Code coverage vs requirement coverage — hạn chế của coverage %

### 2.3 Test levels & types
- [ ] Unit / integration / component / system / E2E / acceptance
- [ ] Smoke / sanity / regression / re-test
- [ ] Functional vs non-functional

### 2.4 Test strategy
- [ ] Test pyramid, test trophy, ice-cream cone (anti-pattern)
- [ ] Quyết định test ở tầng nào (chi phí, tốc độ, độ tin cậy)
- [ ] Risk-based testing: xác định risk, ưu tiên theo impact × likelihood
- [ ] Shift-left & shift-right
- [ ] Test plan vs test strategy — cấu trúc tài liệu

### 2.5 Requirement & traceability
- [ ] Phân tích requirement, phát hiện mơ hồ / thiếu
- [ ] Acceptance criteria, Given-When-Then
- [ ] Traceability matrix (requirement ↔ test case ↔ defect)

### 2.6 Defect management
- [ ] Viết bug report tốt (steps, expected/actual, evidence)
- [ ] Severity vs priority
- [ ] Root cause analysis cơ bản (5 Whys)

---

## 3. UI automation — P0

### 3.1 Playwright
- [ ] Locator strategy: role, text, test-id, chaining, filter
- [ ] Auto-waiting & web-first assertions
- [ ] Fixtures: built-in, custom, scope (test/worker), fixture override
- [ ] Authentication: `storageState`, setup project
- [ ] Network: `route`, mock/modify response, wait for request/response
- [ ] Trace viewer, video, screenshot, debug mode
- [ ] Multi-tab, iframe, file upload/download, dialog
- [ ] Projects & config theo browser/môi trường

### 3.2 Cypress
- [ ] Kiến trúc chạy trong browser — khác biệt với Playwright
- [ ] Command chain, retry-ability, custom commands
- [ ] `cy.intercept` (stub, spy, alias)
- [ ] `cy.session`, fixtures, environment variables
- [ ] Component testing
- [ ] Hạn chế: multi-tab, cross-origin (`cy.origin`)

### 3.3 Selenium (mức hiểu để so sánh / phỏng vấn)
- [ ] WebDriver protocol, implicit vs explicit wait
- [ ] Selenium Grid

### 3.4 Flaky test
- [ ] Nguyên nhân: timing, test phụ thuộc nhau, data dùng chung, môi trường
- [ ] Chiến lược: retry policy, quarantine, phát hiện flaky qua lịch sử chạy
- [ ] Loại bỏ fixed wait

### 3.5 Page Object & tổ chức UI test
- [ ] Page Object / Component Object
- [ ] Locator dạng getter, tách locator khỏi action
- [ ] Business flow layer (Facade)

---

## 4. API testing — P0

### 4.1 HTTP & REST
- [ ] Method, status code, header, idempotent vs safe method
- [ ] REST conventions: resource, pagination, filtering, versioning
- [ ] Content negotiation, CORS (mức hiểu)

### 4.2 Authentication & Authorization
- [ ] Basic, API key, Bearer token
- [ ] JWT: cấu trúc, verify, expiry, refresh
- [ ] OAuth2 / OIDC flows
- [ ] Session/cookie-based auth

### 4.3 Validation
- [ ] Status + body + header assertion
- [ ] Schema validation (JSON Schema, Zod, Ajv)
- [ ] Negative testing: input sai kiểu, thiếu field, biên
- [ ] Verify phía DB / side effect

### 4.4 GraphQL
- [ ] Query, mutation, variables
- [ ] Lỗi trả về 200 kèm `errors`
- [ ] Introspection, N+1 (mức hiểu)

### 4.5 Protocol khác (mức hiểu)
- [ ] WebSocket / SSE
- [ ] gRPC & protobuf

### 4.6 Tooling
- [ ] Playwright APIRequestContext
- [ ] Postman / Newman
- [ ] Mock server: WireMock, MSW

---

## 5. Framework architecture — P0

### 5.1 Kiến trúc nhiều tầng
- [ ] Infrastructure layer: driver, HTTP client, config, logger
- [ ] Business layer: page object, API client, flow
- [ ] Test layer: chỉ chứa kịch bản & assertion
- [ ] Ranh giới giữa infrastructure action và business logic

### 5.2 Configuration & môi trường
- [ ] Config theo môi trường (dev/staging/prod), env variables, secrets
- [ ] Feature flag trong test

### 5.3 Test data strategy
- [ ] Static vs dynamic data
- [ ] Data factory / builder, faker
- [ ] Seeding qua API/DB, cleanup / teardown
- [ ] Data isolation khi chạy song song

### 5.4 Parallelization & scaling
- [ ] Workers, sharding
- [ ] Test independence
- [ ] Giảm thời gian chạy: bỏ fixed wait, login qua API, reuse state

### 5.5 Reporting & logging
- [ ] HTML report, Allure, custom reporter
- [ ] Gắn evidence (trace, screenshot, log) khi fail
- [ ] Gửi kết quả lên Slack / Teams

### 5.6 Maintainability
- [ ] Shared library / monorepo package
- [ ] Versioning framework, changelog
- [ ] Coding convention & tài liệu cho người dùng framework

### 5.7 So sánh kiến trúc
- [ ] POM vs Screenplay vs keyword-driven vs BDD (Cucumber)
- [ ] Ưu/nhược — chọn kiến trúc theo team & sản phẩm

---

## 6. CI/CD & Git — P0

### 6.1 Git
- [ ] Branching strategy: Git Flow, trunk-based
- [ ] Rebase vs merge, cherry-pick, bisect, resolve conflict
- [ ] Merge request & code review flow

### 6.2 GitLab CI
- [ ] Stages, jobs, `rules`, `needs` (DAG)
- [ ] Cache vs artifacts
- [ ] Variables, protected/masked variables
- [ ] `parallel`, matrix, parent-child pipelines, `include`/`extends`
- [ ] Scheduled pipeline, manual job
- [ ] Runner: shared vs specific, Docker executor

### 6.3 Test trong pipeline
- [ ] Chạy test ở stage nào (MR, merge, nightly, pre-release)
- [ ] Quality gate: chặn merge khi fail
- [ ] Test impact analysis: chỉ chạy test liên quan đến thay đổi
- [ ] Publish report & artifacts

### 6.4 CD concepts (mức hiểu)
- [ ] Blue-green, canary, feature flag
- [ ] Smoke test sau deploy

---

## 7. SQL & backend — P0

### 7.1 SQL
- [ ] SELECT, JOIN, GROUP BY, HAVING, subquery
- [ ] Window functions (cơ bản)
- [ ] Transaction, isolation level (mức hiểu)
- [ ] Index — ảnh hưởng tới query (mức hiểu)

### 7.2 NoSQL
- [ ] DynamoDB: partition key, sort key, GSI
- [ ] Redis: data types, TTL
- [ ] MongoDB (mức đọc hiểu)

### 7.3 Backend concepts
- [ ] Kiến trúc monolith vs microservices
- [ ] Message queue & event-driven (Kafka, SQS, BullMQ)
- [ ] Caching & cache invalidation
- [ ] Serverless (Lambda) — cold start, timeout

---

## 8. Mentoring & code review — P0

### 8.1 Code review
- [ ] Checklist review test code (readability, flaky risk, assertion đủ/thiếu)
- [ ] Feedback mang tính xây dựng

### 8.2 Mentoring
- [ ] Onboarding người mới vào framework
- [ ] Pair programming, viết guideline / tài liệu nội bộ

### 8.3 Giao tiếp & ảnh hưởng
- [ ] Trình bày quality risk cho PM / dev lead
- [ ] Tham gia refinement, đặt câu hỏi về testability
- [ ] Bug triage & postmortem

---

## 9. Docker & cloud cơ bản — P1

### 9.1 Docker
- [ ] Image, container, layer, Dockerfile
- [ ] Volume, network, port mapping
- [ ] CPU/memory limit
- [ ] docker compose: chạy app + DB + test cùng lúc
- [ ] Chạy test trong container (Playwright image)

### 9.2 Kubernetes (mức hiểu)
- [ ] Pod, deployment, service, namespace
- [ ] `kubectl logs/describe/exec` để debug

### 9.3 AWS cho SDET
- [ ] Lambda, API Gateway
- [ ] DynamoDB, S3
- [ ] CloudWatch Logs — tìm log khi debug
- [ ] IAM ở mức hiểu permission

---

## 10. Performance testing — P1

### 10.1 Khái niệm
- [ ] Load / stress / spike / soak / breakpoint test
- [ ] Metrics: throughput, latency (p50/p95/p99), error rate, concurrency
- [ ] Little's Law, open vs closed workload model

### 10.2 k6
- [ ] Scenarios & executors (constant-vus, ramping-arrival-rate…)
- [ ] Thresholds, checks, custom metrics
- [ ] Test data, parameterization, correlation
- [ ] Chạy k6 trong CI

### 10.3 Phân tích kết quả
- [ ] Đọc biểu đồ latency vs load, tìm điểm bão hòa
- [ ] Phân biệt bottleneck phía client test vs phía server
- [ ] k6 → Prometheus → Grafana dashboard
- [ ] Viết performance test report

### 10.4 Chiến lược
- [ ] Xây load model từ dữ liệu production
- [ ] Môi trường test perf & baseline
- [ ] Performance regression trong CI

---

## 11. Microservices & contract testing — P1

### 11.1 Kiến thức microservices
- [ ] Sync (REST/gRPC) vs async (event/message)
- [ ] API gateway, service discovery (mức hiểu)
- [ ] Saga pattern, distributed transaction (mức hiểu)

### 11.2 Contract testing
- [ ] Consumer-driven contract — khác gì integration test
- [ ] Pact: consumer test, provider verification, Pact Broker
- [ ] `can-i-deploy` trong CI
- [ ] Schema-based contract (OpenAPI)

### 11.3 Integration testing có cô lập
- [ ] Service virtualization: WireMock, mock server
- [ ] Testcontainers: dựng DB/Redis/Kafka thật trong test

### 11.4 Event-driven testing
- [ ] Test producer / consumer
- [ ] Chờ async: polling, timeout hợp lý
- [ ] Dead letter queue, message retry

---

## 11.5 Concurrency & data consistency — P1

### 11.5.1 Race condition
- [ ] Khái niệm, check-then-act
- [ ] Gửi request song song để tái hiện race
- [ ] Ví dụ: rút tiền 2 lần, dùng voucher nhiều lần

### 11.5.2 Lost update & locking
- [ ] Lost update, dirty read
- [ ] Optimistic locking (version / ETag / `If-Match`)
- [ ] Pessimistic locking (mức hiểu)

### 11.5.3 Idempotency
- [ ] Idempotent method trong HTTP
- [ ] Idempotency-Key cho POST
- [ ] Test retry không tạo dữ liệu trùng

### 11.5.4 Ordering
- [ ] Message đến sai thứ tự
- [ ] Sequence number, xử lý event cũ đến sau

### 11.5.5 Eventual consistency
- [ ] Khái niệm, cửa sổ không nhất quán
- [ ] Assertion có polling / retry thay vì assert ngay

---

## 12. Resilience testing (Fault Injection) — P1

### 12.1 Khái niệm
- [ ] Resilience vs reliability vs availability
- [ ] Fault vs error vs failure
- [ ] Mục tiêu: hệ thống xử lý lỗi dependency đúng cách, không làm hỏng dữ liệu

### 12.2 Các loại fault
- [ ] Latency (server chậm)
- [ ] Error response (5xx tạm thời)
- [ ] Connection abort / reset
- [ ] Drop response (server đã xử lý, client không nhận được)
- [ ] Hang (không phản hồi)
- [ ] Dependency down (DB, cache, queue, service khác)
- [ ] Resource exhaustion (CPU, memory, disk)

### 12.3 Cơ chế chịu lỗi cần kiểm tra
- [ ] Timeout (connect timeout, read timeout)
- [ ] Retry + exponential backoff + jitter, giới hạn số lần retry
- [ ] Không retry lỗi 4xx / lỗi không tạm thời
- [ ] Circuit breaker: closed → open → half-open
- [ ] Fallback & graceful degradation
- [ ] Bulkhead, rate limiting (mức hiểu)

### 12.4 Cách inject fault
- [ ] Mức client: Playwright `route`, mock
- [ ] Mức proxy: proxy tự viết, Toxiproxy
- [ ] Mức container: `docker stop` / `docker pause` / giới hạn tài nguyên
- [ ] Mức code: feature flag inject lỗi

### 12.5 Assertion
- [ ] Phía client: timeout đúng, retry đúng, thông báo lỗi phù hợp
- [ ] Phía server: không trùng / mất dữ liệu
- [ ] Recovery: hệ thống tự phục hồi khi dependency sống lại

---

## 13. Observability — P1

### 13.1 Ba trụ cột
- [ ] Logs: structured logging, correlation ID
- [ ] Metrics: counter, gauge, histogram
- [ ] Traces: span, trace context, distributed tracing

### 13.2 Tooling
- [ ] OpenTelemetry (mức hiểu)
- [ ] Prometheus, Grafana
- [ ] CloudWatch / ELK / Datadog (đọc & query)

### 13.3 Ứng dụng cho SDET
- [ ] Debug test fail bằng log / trace
- [ ] Dùng telemetry production để tìm khoảng trống coverage
- [ ] Assert qua log/metric (vd: event đã được publish)

---

## 14. AI-assisted testing & AI system testing — P1

### 14.1 AI-assisted engineering
- [ ] Dùng AI để sinh test case / test code từ requirement
- [ ] AI hỗ trợ triage lỗi, phân tích log
- [ ] Prompt engineering cho tác vụ testing
- [ ] Review & kiểm chứng output của AI

### 14.2 Testing hệ thống AI / LLM
- [ ] Đặc thù non-deterministic: đánh giá theo ngưỡng / thống kê
- [ ] Evaluation dataset, golden set
- [ ] Rule-based vs LLM-as-judge
- [ ] Regression cho prompt / model
- [ ] Hallucination, safety, prompt injection

### 14.3 Voice / conversational AI
- [ ] Đo ASR accuracy (WER), latency end-to-end
- [ ] Test hội thoại nhiều lượt, ngắt lời, context

---

## 15. Security testing (OWASP API) — P2

### 15.1 OWASP API Security Top 10
- [ ] API1 Broken Object Level Authorization (BOLA / IDOR)
- [ ] API2 Broken Authentication
- [ ] API3 Broken Object Property Level Authorization (mass assignment, excessive data exposure)
- [ ] API4 Unrestricted Resource Consumption
- [ ] API5 Broken Function Level Authorization
- [ ] API6 Unrestricted Access to Sensitive Business Flows
- [ ] API7 Server Side Request Forgery (SSRF)
- [ ] API8 Security Misconfiguration
- [ ] API9 Improper Inventory Management
- [ ] API10 Unsafe Consumption of APIs

### 15.2 Kỹ năng SDET
- [ ] Viết security test tự động trong framework (authz matrix, input injection)
- [ ] Đưa security check vào CI
- [ ] Nhận diện vấn đề nâng cao để báo cho security team

---

## 16. SLO/SLI & quality metrics — P2

### 16.1 SLI / SLO / SLA
- [ ] Định nghĩa, ví dụ (availability, latency)
- [ ] Error budget

### 16.2 Quality metrics
- [ ] Escaped defects, defect leakage
- [ ] Flaky rate, test execution time
- [ ] DORA metrics: deployment frequency, lead time, change failure rate, MTTR
- [ ] Vì sao không dùng bug count làm KPI

### 16.3 Quality dashboard
- [ ] Chọn metric, nguồn dữ liệu, cách trình bày cho stakeholder

---

## 17. Chaos engineering — P2

### 17.1 Nguyên tắc
- [ ] Steady state hypothesis
- [ ] Blast radius, kiểm soát phạm vi
- [ ] Game day

### 17.2 Tooling (mức biết)
- [ ] Chaos Mesh, Litmus, Gremlin, AWS FIS

### 17.3 Khác biệt với Fault Injection (#12)
- [ ] Fault injection: kiểm tra có chủ đích ở mức component / test
- [ ] Chaos engineering: thí nghiệm ở mức hệ thống, thường trên môi trường gần production

---

## 18. Mobile, accessibility, visual testing — P2

### 18.1 Mobile
- [ ] Appium: driver, capabilities, locator
- [ ] Real device vs emulator, cloud farm (BrowserStack)
- [ ] Đặc thù: gesture, permission, network condition

### 18.2 Accessibility
- [ ] WCAG cơ bản
- [ ] axe-core tích hợp Playwright

### 18.3 Visual testing
- [ ] Screenshot comparison, threshold
- [ ] Quản lý baseline, xử lý vùng động