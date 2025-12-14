require('dotenv').config();

const { colors } = require('./helpers/colors.js');
const {leerInput,inquirerMenu,pausa, listarCiudades} = require('./helpers/inquirer.js');
const Busquedas = require('./models/busquedas.js');

const main = async() => {
    let opcion = '';
    const busquedas = new Busquedas();

    do{
        opcion = await inquirerMenu();
        switch(opcion){
            case 1:
                // Mostrar mensaje
                const termino = await leerInput('Ciudad: ');

                const lugares = await busquedas.ciudad(termino);
                const idSeleccionado = await listarCiudades(lugares);
               

                if(idSeleccionado !== '0'){
                    const lugarSeleccionado = lugares.find(l => l.id ===idSeleccionado);
                   
                    busquedas.agregarHistorial(lugarSeleccionado.nombre);
                    busquedas.guardarDB()
                    const {nombre,lat,lng} = lugarSeleccionado;
                    const clima = await busquedas.clima(lat,lng);
                    
                    console.log('\nInformacion de la cidudad\n'.green)
                    console.log('Ciudad: '.green + nombre)
                    console.log('Lat: '.green + lng)
                    console.log('Lng: '.green + lat)
                    console.log('Temperatura: '.green      + clima.main.temp + ' °C')
                    console.log('Estado del clima: '.green + clima.weather[0].description)
                    console.log('Mínima: '.green + clima.main.temp_min + ' °C')
                    console.log('Máxima: '.green + clima.main.temp_max + ' °C') 
                }
               
                break;

            case 2:
                const salida = busquedas.capitalizeHistorial();
                console.log(salida);
                break;
        }
        if(opcion!== 0) await pausa();
    }while(opcion !== 0)
   
}

main()