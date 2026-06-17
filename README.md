# sample-semgrep

Project JS **cố tình chứa lỗ hổng bảo mật** để kiểm chứng khả năng phát hiện của
Semgrep CE. Không dùng cho production.

## Chạy quét

```bash
semgrep --config p/javascript src/
# hoặc
semgrep --config auto src/
```

## Bản đồ lỗ hổng

| Test Case | File | Dòng | Lỗ hổng |
|-----------|------|------|---------|
| 1  | `src/db.js`            | 12 | SQL Injection |
| 2  | `src/commands.js`      | 6  | Command Injection (ping) |
| 3  | `src/secrets.js`       | 4  | Hardcoded Password |
| 4  | `src/secrets.js`       | 7  | Hardcoded API Key |
| 5  | `src/dangerous-eval.js`| 5  | eval() trên input người dùng |
| 6  | `src/commands.js`      | 11 | Command Injection (req.body.cmd) |
| 7  | `src/crypto.js`        | 5  | Weak Random (Math.random) |
| 8  | `src/objects.js`       | 6  | Prototype Pollution |
| 9  | `src/regex.js`         | 5  | Insecure Regex / ReDoS |
| 10 | `src/files.js`         | 6  | Path Traversal |
| 11 | `src/auth.js`          | 8  | JWT verify (ignoreExpiration) |
| 12 | `src/deserialize.js`   | 6  | Dangerous deserialize |
