console.log("hola mundo")

const { Client } = require("pg")



const obtenerCatergorias = async () => {
    const client = new Client({
        user: "postgres",
        host: "containers-us-west-41.railway.app",
        database: "railway",
        password: "ifEBrXSfm2Foh1Nrda5V",
        port: 6201,

    });

    await client.connect();
    const res = await client.query('Select * from "user"');
    const responseNFC = await client.query("Select * from nfc");
    const responseSOCIALS = await client.query("Select * from socials");
    const responseIMAGES = await client.query("Select * from images");

    const result = res.rows;


    await client.end();
    return {
        users: res.rows,
        nfc: responseNFC.rows,
        socials: responseSOCIALS.rows,
        images: responseIMAGES.rows
    };
};





obtenerCatergorias().then((result) => {
    console.log(result);
});