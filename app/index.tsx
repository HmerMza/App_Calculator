import ButtonCalculator from "@/components/ButtonCalculator";
import ThemerText from "@/components/ThemerText";
import { Colors } from "@/constants/Colors";
import useCalculator from "@/hooks/useCalculator";
import { GlobalStyles } from "@/styles/global-styles";
import React from "react";

import { View } from "react-native";

const Index = () => {
  const {
    prevNumber,
    agregarNumero,
    limpiarTodo,
    cambiarSigno,
    eliminarUltimo,
    formula,
    operacionDivision,
    operacionMultiplicacion,
    operacionResta,
    operacionSuma,
    calcularResultado,
  } = useCalculator();
  return (
    <View style={GlobalStyles.calculatorContainer}>
      {/* //resultados */}
      <View style={GlobalStyles.containerResult}>
        <ThemerText> {formula}</ThemerText>
        {formula === prevNumber ? (
          <ThemerText variant="h2"> </ThemerText>
        ) : (
          <ThemerText variant="h2">{prevNumber}</ThemerText>
        )}
      </View>

      {/* Botones */}
      <View style={GlobalStyles.containerButtonRow}>
        <ButtonCalculator
          label="C"
          onPress={() => limpiarTodo()}
          color={Colors.lightGray}
          blackText
        />
        <ButtonCalculator
          label="+/-"
          onPress={cambiarSigno}
          color={Colors.lightGray}
          blackText
        />
        <ButtonCalculator
          label="del"
          onPress={eliminarUltimo}
          color={Colors.lightGray}
          blackText
        />
        <ButtonCalculator
          label="÷"
          onPress={operacionDivision}
          color={Colors.orange}
        />
      </View>
      {/* Botones 7-9 */}
      <View style={GlobalStyles.containerButtonRow}>
        <ButtonCalculator label="7" onPress={() => agregarNumero("7")} />
        <ButtonCalculator label="8" onPress={() => agregarNumero("8")} />
        <ButtonCalculator label="9" onPress={() => agregarNumero("9")} />
        <ButtonCalculator
          label="x"
          onPress={operacionMultiplicacion}
          color={Colors.orange}
        />
      </View>
      {/* Botones 4-6 */}
      <View style={GlobalStyles.containerButtonRow}>
        <ButtonCalculator label="4" onPress={() => agregarNumero("4")} />
        <ButtonCalculator label="5" onPress={() => agregarNumero("5")} />
        <ButtonCalculator label="6" onPress={() => agregarNumero("6")} />
        <ButtonCalculator
          label="-"
          onPress={operacionResta}
          color={Colors.orange}
        />
      </View>
      {/* Botones 1-3 */}
      <View style={GlobalStyles.containerButtonRow}>
        <ButtonCalculator label="1" onPress={() => agregarNumero("1")} />
        <ButtonCalculator label="2" onPress={() => agregarNumero("2")} />
        <ButtonCalculator label="3" onPress={() => agregarNumero("3")} />
        <ButtonCalculator
          label="+"
          onPress={operacionSuma}
          color={Colors.orange}
        />
      </View>
      {/* Botones 0-= */}
      <View style={GlobalStyles.containerButtonRow}>
        <ButtonCalculator
          label="0"
          doubleSize
          onPress={() => agregarNumero("0")}
        />
        <ButtonCalculator label="." onPress={() => agregarNumero(".")} />
        <ButtonCalculator
          label="="
          onPress={calcularResultado}
          color={Colors.orange}
        />
      </View>
    </View>
  );
};

export default Index;
