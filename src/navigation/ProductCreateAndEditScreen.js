import React, { Component } from "react";
import { Color, Styles } from "@common";
import { Menu, Logo, EmptyView } from "./IconNav";
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  Platform
} from "react-native";
import ProductCreateAndEdit from "../containers/NetworksHome/ProductCreateAndEdit.js"

export default class ProductCreateAndEditScreen extends Component {
  static navigationOptions = ({ navigation }) => ({
    headerTitle: Logo(),
    headerLeft: Menu(),
    headerRight: EmptyView(),

    headerTintColor: Color.headerTintColor,
    headerStyle: Styles.Common.toolbar,
    headerTitleStyle: Styles.Common.headerStyle
  });

  render() {
    const { navigation } = this.props;
    return <ProductCreateAndEdit navigation={navigation} />;
  }
}
