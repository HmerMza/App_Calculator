

import { useEffect, useRef, useState } from 'react'


enum Operator {
    add = "+",
    subtract = "-",
    divide = "÷",
    multiply = "x"
}
export default function useCalculator() {
    const [formula, setFormula] = useState<string>("0")
    const [number, setNumber] = useState<string>("0")
    const [prevNumber, setPrevNumber] = useState<string>("0")

    const lastOperator = useRef<Operator>(null)

    useEffect(() => {
        if (lastOperator.current) {
            const primeraParte = formula.split(" ").at(0);
            setFormula(`${primeraParte} ${lastOperator.current} ${number}`)
        } else {
            setFormula(number)
        }
    }, [number])

    useEffect(() => {
        const subResult = calcularSubResultado();
        setPrevNumber(subResult.toString())
    }, [formula])


    //para guardar el numero anterior
    const setLastNumber = () => {
        calcularResultado();
        if (number.endsWith(".")) {
            setPrevNumber(number.slice(0, -1))
        } else {
            setPrevNumber(number)
        }

        setNumber("0")
    }


    //operaciones

    const operacionDivision = () => {
        setLastNumber();
        lastOperator.current = Operator.divide
    }

    const operacionSuma = () => {
        setLastNumber();
        lastOperator.current = Operator.add
    }

    const operacionResta = () => {
        setLastNumber();
        lastOperator.current = Operator.subtract
    }

    const operacionMultiplicacion = () => {
        setLastNumber();
        lastOperator.current = Operator.multiply
    }


    //funcion
    const agregarNumero = (numero: string) => {
        //para prevenir que encadene varios 0
        if (number === "0" && numero === "0") {
            return null
        }
        //para prevenir que encadene mas de 1 punto
        if (number.includes(".") && numero === ".") {
            return
        }
        //este es para cuando el primer numero es el 0
        if (number === "0" && numero !== "0") {
            if (numero === ".") {

                return setNumber(number + numero);
            }
            setNumber(numero);
            return
        }
        setNumber(number + numero);
    }

    //funcion limpiar 
    const limpiarTodo = () => {
        setNumber("0");
        setPrevNumber("0")
        setFormula("0")
        lastOperator.current = null;
    }

    //funcion para cambiar signo
    const cambiarSigno = () => {
        setNumber((Number(number) * (-1)).toString());
    }

    //funcion para eliminar el ultimo

    const eliminarUltimo = () => {
        const temporal = number;
        const nuevoValor = temporal.slice(0, -1);
        setNumber(nuevoValor === "" ? "0" : nuevoValor);
    };

    //funcion para calcular el subResultado

    const calcularSubResultado = () => {
        const [primerElemento, signo, segundoElemento] = formula.split(" ")
        const Num1 = Number(primerElemento);
        const Num2 = Number(segundoElemento);

        if (isNaN(Num2)) return Num1

        switch (signo) {
            case Operator.add:
                return Num1 + Num2
            case Operator.divide:
                return Num1 / Num2
            case Operator.subtract:
                return Num1 - Num2
            case Operator.multiply:
                return Num1 * Num2
            default:
                throw new Error(`operacion not soported`)
        }

    }

    //funcion para calcular el resultado

    const calcularResultado = () => {
        const subResult = calcularSubResultado();
        setFormula(subResult.toString())
        lastOperator.current = null;
        setPrevNumber("0")
    }




    return { number, prevNumber, agregarNumero, limpiarTodo, cambiarSigno, eliminarUltimo, formula, operacionDivision, operacionMultiplicacion, operacionResta, operacionSuma, calcularResultado }
}


