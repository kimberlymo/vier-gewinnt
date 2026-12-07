/**
 *  Webservice mit Express
 *  WBE-Praktikum VORLAGE
 */
import express from "express"
import type { ErrorRequestHandler } from "express"
import { createInitialGameState } from "../state.js"
import { CONNECT4_API_KEY, CONNECT4_DATA_KEY } from "./apiConfig.js"
import { fileURLToPath } from "node:url"

const app = express()
app.disable("x-powered-by")

export class Connect4Error extends Error {
    constructor(
        public readonly status: number,
        message: string
    ) {
        super(message)
        this.name = "Connect4Error"
    }
}

//  Zufällige ID erzeugen, Quelle:
//  https://stackoverflow.com/questions/6860853/generate-random-string-for-div-id#6860916
//
const guidGenerator = () => {
    const S4 = () =>
        (Math.trunc((1 + Math.random()) * 0x10000)).toString(16).substring(1)

    return (
        S4() +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        "-" +
        S4() +
        S4() +
        S4()
    )
}

// Serve the HTML, CSS, and browser scripts from the parent src directory.
app.use(express.static(fileURLToPath(new URL("../", import.meta.url))))

//  check API-Key
app.use("/api", function (req, res, next) {
    const key = req.query["api-key"]

    if (typeof key !== "string") {
        return next(new Connect4Error(400, "api key required"))
    }

    if (!apiKeys.has(key)) {
        return next(new Connect4Error(401, "invalid api key"))
    }

    next()
})

//  JSON-Daten akzeptieren
app.use(express.json())

//  gültige API-Keys
const apiKeys = new Set(["wbeweb", CONNECT4_API_KEY])

//  unsere tolle in-memory Datenbank :)
const data: Record<string, unknown> = {
    [CONNECT4_DATA_KEY]: createInitialGameState()
}

//  GET-Request bearbeiten
//
app.get("/api/data/:id", function (req, res, next) {
    const id = req.params.id
    const result = data[id]

    if (result) res.send(result)
    else next()
})

//  POST-Request bearbeiten
//
app.post("/api/data", function (req, res, next) {
    const id = guidGenerator()
    data[id] = req.body
    res.send({ id })
})

//  DELETE-Request bearbeiten
//
app.delete("/api/data/:id", function (req, res, next) {
    const id = req.params.id
    delete data[id]
    res.sendStatus(204)
})

//  PUT-Request bearbeiten
//
app.put("/api/data/:id", function (req, res, next) {
    const id = req.params.id
    if (data[id]) {
        data[id] = req.body
        res.send(req.body)
    } else next()
})

//  Middleware mit vier Argumenten wird zur Fehlerbehandlung verwendet
//
const errorHandler: ErrorRequestHandler = function (err, req, res, next) {
    res.status(err.status || 500)
    res.send({ error: err.message })
}
app.use(errorHandler)

//  Catch-all: wenn keine vorangehende Middleware geantwortet hat, wird
//  hier ein 404 (not found) erzeugt
//
app.use(function (req, res) {
    res.status(404)
    res.send({ error: "not found" })
})

app.listen(3000, () => {
    console.log("Vier gewinnt läuft unter http://localhost:3000/connect4.html")
})
