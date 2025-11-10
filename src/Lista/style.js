import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  itemContainer: {
    marginBottom: 20,
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    elevation: 3,
  },
  imagem: {
    width: 300,
    height: 180,
    borderRadius: 10,
    marginVertical: 8, 
  },
  tituloItem: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4, // espaço entre título e imagem
  },
legenda: {
  fontSize: 16,       
  fontWeight: "400",
  color: "#555",
  textAlign: "center",
  marginTop: 4,
},

});