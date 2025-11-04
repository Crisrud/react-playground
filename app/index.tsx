import React from "react";
import { Image, Text, TextInput, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>

      <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}>
        
        {/* <Text>Linha 1.</Text>
        <Text>Linha 2.</Text>
        <Text>Linha 3.</Text>
        <Text>Linha 4.</Text>  */}

        <Text>Shake your phone to open the developer menu.</Text>
        <Text>Shake your phone to open the developer menu Linha 1.</Text>

        <Saudacao name="João"/>
        <Saudacao name="Maria"/>
        <Saudacao name="Pedro" sobrenome="Silva"/>
        
        <Image
          source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}}
          style={{width: 50, height: 50}}
        
        />
        <Image
          source={require("@/assets/images/icon.png")}
          style={{width: 100, height: 100}}
          />

          <TextInput
            style={{
              height: 40,
              borderColor: 'gray',
              borderWidth: 1,
              width: 200,
              marginTop: 20,
              paddingLeft: 10,
                        }}
            placeholder="Digite algo aqui"
            keyboardType="numeric"
          />


      </View> 
            
          
      
    </View>



  );
}

interface SaudacaoProps {
  name: string;
  sobrenome ?: string
}

const Saudacao = ({
  name,
  sobrenome
}: SaudacaoProps) => {
  return (
    <View>
      <Text>Olá, {name}{sobrenome ? ` ${sobrenome}` : ''}!
      </Text>

     
    </View>
  );
}
