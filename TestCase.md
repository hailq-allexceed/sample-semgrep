(Static Security)

## Test Case 1: SQL Injection

```ts
await db.query(
    "SELECT * FROM users WHERE id=" + id
);
```

Kỳ vọng:

- SQL Injection

---

## Test Case 2: Command Injection

```ts
exec("ping " + host);
```

Kỳ vọng:

- Command Injection

---

## Test Case 3: Hardcoded Password

```ts
const password = "123456";
```

Kỳ vọng:

- Hardcoded Secret

---

## Test Case 4: Hardcoded API Key

```ts
const API_KEY = "sk-test-xxxxxxxx";
```

---

## Test Case 5: eval()

```ts
eval(userInput);
```

---

## Test Case 6: child_process.exec

```ts
exec(req.body.cmd);
```

---

## Test Case 7: Weak Random

```ts
Math.random()
```

---

## Test Case 8: Prototype Pollution

```ts
obj[userInput] = value;
```

---

## Test Case 9: Insecure Regex

```ts
new RegExp(userInput)
```

---

## Test Case 10: Path Traversal

```ts
fs.readFileSync(req.query.file)
```

---

## Test Case 11: JWT verify disabled

```ts
jwt.verify(token, secret, {
    ignoreExpiration: true
});
```

---

## Test Case 12: Dangerous deserialize

```ts
serialize.deserialize(input)
```
