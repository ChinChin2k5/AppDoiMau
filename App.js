import React, { Component } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      bgColor: 'green'
    };
  }
  handleChangeColor = (color) => {
    this.setState({
      bgColor: color
    });
  };
  render() {
    return (
      <View style={[styles.container, {backgroundColor: this.state.bgColor}]}>
        <Text style={styles.titleText}>{this.state.bgColor.toUpperCase()}</Text>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'green'}]}
          onPress={() => this.handleChangeColor('green')}>
          <Text style={styles.buttonText}>GREEN</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'blue'}]}
          onPress={() => this.handleChangeColor('blue')}>
          <Text style={styles.buttonText}>BLUE</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'brown'}]}
          onPress={() => this.handleChangeColor('brown')}>
          <Text style={styles.buttonText}>BROWN</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'yellow'}]}
          onPress={() => this.handleChangeColor('yellow')}>
          <Text style={styles.buttonText}>YELLOW</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'red'}]}
          onPress={() => this.handleChangeColor('red')}>
          <Text style={styles.buttonText}>RED</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, {backgroundColor: 'black'}]}
          onPress={() => this.handleChangeColor('black')}>
          <Text style={styles.buttonText}>BLACK</Text>
        </TouchableOpacity>
      </View>
    )
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  titleText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 50,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
});
export default App;