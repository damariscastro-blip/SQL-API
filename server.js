const express = require("express");
const sql = require("mssql");
const cors = require("cors");

const app = express();
app.use(cors());

const config = {
    user: "damaris_castro",
    password: "b7X@4Zt#$4}6",
    server: "ccdcslq01.database.windows.net",
    database: "WFDB",
    options: {
        encrypt: true
    }
};

app.get("/data", async (req, res) => {
    try {
        await sql.connect(config);

        const result = await sql.query("SELECT TOP 10 * FROM tu_tabla");

        res.json(result.recordset);

    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(3000, () => console.log("API running"));
