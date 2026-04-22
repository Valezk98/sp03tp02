import { body } from "express-validator";


function validaciones(){
    return [
        body("nombreSuperheroe").notEmpty().withMessage('Ingrese un nombre de superheroe.').isLength({ min: 3, max: 60}).withMessage('El nombre del superheroe debe tener entre 3 y 60 caracteres.').trim(),
        body("nombreReal").notEmpty().withMessage('Ingrese el nombre real del superheroe.').isLength({ min: 3, max: 60}).withMessage('El nombre del superheroe debe tener entre 3 y 60 caracteres.').trim(),
        body("edad").notEmpty().withMessage('Ingrese la edad del superheroe.').isNumeric().withMessage('La edad deberia ser un numero').isInt({min : 0}).withMessage('No se admiten numeros negativos.').trim(),
        body("poderes").isArray({min : 1}),
        body("poderes.*").isString().isLength({min: 3, max: 60}).trim()
    ]
}

export default validaciones;