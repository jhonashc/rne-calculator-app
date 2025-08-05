import React from 'react';
import { View } from 'react-native';

import ThemeText from '@/components/ThemeText';

import CalculatorButton from '@/components/CalculatorButton';
import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/styles/global-styles';

const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">50 x 50</ThemeText>
        <ThemeText variant="h2">2500</ThemeText>
      </View>

      {/* Filas de botones */}
      {/* Fila 1 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('C')}
        />
        <CalculatorButton
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('+/-')}
        />
        <CalculatorButton
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('del')}
        />
        <CalculatorButton
          label="/"
          color={Colors.orange}
          onPress={() => console.log('/')}
        />
      </View>

      {/* Fila 2*/}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          color={Colors.darkGray}
          onPress={() => console.log('7')}
        />
        <CalculatorButton
          label="8"
          color={Colors.darkGray}
          onPress={() => console.log('8')}
        />
        <CalculatorButton
          label="9"
          color={Colors.darkGray}
          onPress={() => console.log('9')}
        />
        <CalculatorButton
          label="x"
          color={Colors.orange}
          onPress={() => console.log('x')}
        />
      </View>

      {/* Fila 3*/}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          color={Colors.darkGray}
          onPress={() => console.log('4')}
        />
        <CalculatorButton
          label="5"
          color={Colors.darkGray}
          onPress={() => console.log('5')}
        />
        <CalculatorButton
          label="6"
          color={Colors.darkGray}
          onPress={() => console.log('6')}
        />
        <CalculatorButton
          label="-"
          color={Colors.orange}
          onPress={() => console.log('-')}
        />
      </View>

      {/* Fila 4*/}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          color={Colors.darkGray}
          onPress={() => console.log('1')}
        />
        <CalculatorButton
          label="2"
          color={Colors.darkGray}
          onPress={() => console.log('2')}
        />
        <CalculatorButton
          label="3"
          color={Colors.darkGray}
          onPress={() => console.log('3')}
        />
        <CalculatorButton
          label="+"
          color={Colors.orange}
          onPress={() => console.log('+')}
        />
      </View>

      {/* Fila 5*/}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          color={Colors.darkGray}
          doubleSize
          onPress={() => console.log('0')}
        />
        <CalculatorButton
          label="."
          color={Colors.darkGray}
          onPress={() => console.log('.')}
        />
        <CalculatorButton
          label="="
          color={Colors.orange}
          onPress={() => console.log('=')}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
