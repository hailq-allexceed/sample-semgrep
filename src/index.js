// Entry point: wires the vulnerable modules into an Express app
// so that Semgrep's taint/dataflow rules also have request sources.
const express = require("express");

const { getUserById } = require("./db");
const { pingHost, runUserCommand } = require("./commands");
const { runUserInput } = require("./dangerous-eval");
const { generateToken } = require("./crypto");
const { setProp } = require("./objects");
const { buildMatcher } = require("./regex");
const { readUserFile } = require("./files");
const { verifyToken } = require("./auth");
const { loadInput } = require("./deserialize");

const app = express();
app.use(express.json());

app.get("/user", (req, res) => res.json(getUserById(req.query.id)));
app.get("/ping", (req, res) => res.send(pingHost(req.query.host)));
app.post("/run", (req, res) => res.send(runUserCommand(req)));
app.post("/eval", (req, res) => res.send(runUserInput(req.body.code)));
app.get("/token", (req, res) => res.send(generateToken()));
app.post("/prop", (req, res) => res.json(setProp({}, req.body.key, req.body.value)));
app.get("/match", (req, res) => res.send(buildMatcher(req.query.pattern).source));
app.get("/file", (req, res) => res.send(readUserFile(req)));
app.get("/verify", (req, res) => res.json(verifyToken(req.query.token)));
app.post("/load", (req, res) => res.json(loadInput(req.body.data)));

app.listen(3000, () => console.log("listening on :3000"));
