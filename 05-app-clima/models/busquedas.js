const fs = require('fs');
const { query } = require('../helpers/createFetchQuery');

require('dotenv').config();


class Busquedas {
    historial = [];
    dbPath ='./db/database.json';
    
    constructor() {
        this.leerDB();
    }

    async clima(lat=0,lon=0){
        
        const url = query('https://api.openweathermap.org/data/2.5/weather?',{  
            lat,
            lon,
            lang:'es',
            units:'metric',
            appid: process.env.OPENWEATHER_KEY
        });
       
        try{
            const data  = await fetch(url, { method: 'GET' });
            const result= await data.json();
            return result
        }   catch(error){
            console.error(error);  
            return error;
        }
       
    }


    async ciudad(lugar = '') {
        const url = query('https://api.mapbox.com/search/geocode/v6/forward?',{
            q: lugar,
            types: 'place',  
            limit: 5,
            language: "es",
            access_token: process.env.MAPBOX_KEY
        })
          
        try {
            
            const data = await fetch(url, { method: 'GET' });
            const {features}= await data.json();
           
            const formatedData = features.map(p => ({
                 id: p.id,
                 nombre: p.properties.full_address,
                 lng:p.properties.coordinates.longitude,
                 lat:p.properties.coordinates.latitude
            }))
       
            return formatedData ; 
        } catch (error) {
            console.error(error);
            return error;
        }
    }

    agregarHistorial(lugar =''){
        
        if(this.historial.includes(lugar.toLocaleLowerCase())){
            return;
        }

        this.historial = this.historial.splice(0,5);

        this.historial.unshift(lugar.toLocaleLowerCase());

    }

    guardarDB(){
        const payload = {

            historial: this.historial
        }

        fs.writeFileSync(this.dbPath,JSON.stringify(payload))
    }

    leerDB(){

        if(!fs.existsSync(this.dbPath)) return;

        const info = fs.readFileSync(this.dbPath,{encoding:'utf-8'});
       
        const data =JSON.parse(info);
        this.historial = data.historial;

       
    }

    capitalizeHistorial(){
        let salida = '\n';

        this.historial.forEach((p,index)=> {
            const palabrasCiudad = p.split(' ');
            salida+=`${index+1+''.green} `
            palabrasCiudad.forEach((palabra,) => {
                const mayus = palabra.slice(0,1).toUpperCase();
                const restoPalabra = palabra.slice(1,);
                const palabraCapitalizada = mayus+restoPalabra
                salida+=`${palabraCapitalizada} `
            })
            salida+='\n'
            
        })

        return salida;
        
    }
}

module.exports = Busquedas;
