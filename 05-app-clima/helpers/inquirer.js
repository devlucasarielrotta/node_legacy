const inquirer       = require('inquirer')
const {colors}       = require('./colors.js');

const preguntas = [
    {   
        type: 'list',
        name: 'opcion',
        message: '¿Qué desea hacer?',
        choices: [
            {
                value: 1,
                name: `${'1'.green}. Buscar ciudad`
            },
            {
                value: 2,
                name: `${'2'.green}. Historial`
            },
            {
                value: 0,
                name: `${'0'.red}. Salir`
            }
        ]
    }
]

const inquirerMenu = async () => {
    console.clear();
    console.log('====================='.green)
    console.log('Seleccione una opción'.white)
    console.log('=====================\n'.green)

    const {opcion} = await inquirer.prompt(preguntas)

    return opcion;
};

const pausa = async () => {
    const options = {
        type: 'input',
        name: 'opcion',
        message: `\nPresione ${'Enter'.green} para continuar`,
        
    }

    await inquirer.prompt(options)
}

const leerInput = async (message) => {
    const question = [{
        message,
        type: 'input',
        name: 'opcion',
        validate(value){
            if(value.length === 0){
                return 'Por favor ingrese un valor'
            }

            return true;
        }

        
    }]

    const {opcion} = await inquirer.prompt(question)
    return opcion;
}



const confirmar = async(message) => {
    const question = [
        {
            type:'confirm',
            name:'ok',
            message
        }
    ]

    const {ok} = await inquirer.prompt(question);
    return ok;
}

const listarCiudades = async(ciudades = [])=> {
    const choices = ciudades.map((ciudad,index) => {
        return {
            value: ciudad.id,
            name:  `${(index+1).toString().green} ${ciudad.nombre}`
        }
    });

    choices.unshift({
        value:'0',
        name: '0'.green + ' Cancelar'
    })

    const preguntas = [
        {
            type:'list',
            name: 'id',
            message: 'Seleccione lugar:',
            choices
        }
    ]

    const  {id } = await inquirer.prompt(preguntas);
    return id;
}


module.exports = {
    inquirerMenu,
    pausa,
    leerInput,
    confirmar,
    listarCiudades
}