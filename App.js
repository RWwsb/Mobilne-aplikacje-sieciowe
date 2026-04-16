import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  SafeAreaView,
  Text,
  FlatList,
  View,
  ActivityIndicator,
  Image,
  TextInput,
  Button,
} from "react-native";

export default function App() {
  const [posts, setterPosts] = useState([]);
  const [loading, setterLoading] = useState(false); //Loading indicator polecenie 4
  const [error, setterError] = useState(null); //Polecenie 5

  const [title, setterTitle] = useState("");
  const [body, setterBody] = useState("");
  const [userId, setterUserID] = useState("");
  const [message, setterMessage] = useState("");
  const [inputError, setterInputError] = useState("");

  const [successMessage, setterSuccess] = useState("");
  const [serverResponse, setterServerResponse] = useState(null);
  //A
  const fetchPosts = async () => {
    setterLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      if (!response.ok) {
        throw new Error("Server error"); //polecenie sprawdzenia poprawnosci
      }
      const data = await response.json();
      setterPosts(data);
    } catch (err) {
      setterError("Cannot download the data"); //Polecenie 5
    } finally {
      setterLoading(false);
    }
  };

  //Fetch posts at tthe start of the app
  useEffect(() => {
    fetchPosts();
  }, []);

  //Show elements polecenie 2/3
  const render = ({ item }) => (
    <View style={styles.post}>
      <Image
        source={{ uri: `https://i.pravatar.cc/150?img=${item.id % 70}` }}
        style={styles.avatar}
      />
      <View style={styles.content}>
        <Text style={styles.bolded}>ID: {item.id} </Text> {/* ID */}
        {/* title */}
        <Text>
          <Text style={styles.bolded}>Title: </Text> {item.title}
        </Text>{" "}
        {/* body */}
        <Text>
          <Text style={styles.bolded}>Description:</Text> {item.body}
        </Text>{" "}
      </View>
    </View>
  );

  //B, normalnie umiescilbym to polaczenie nad renderem ale w celach widocznosci polecen ustawilem to tak
  const post = async () => {
    if (!title || !body || !userId) {
      setterInputError("Enter all fields");
      return;
    }
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            body,
            userId: Number(userId),
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Error");
      }

      const data = await response.json();
      setterServerResponse(data); //Odpowiedz serwera
      setterSuccess("Successfuly sent a post");
      setTimeout(() => setterSuccess(""), 5000); //Auto chowanie
      setTimeout(() => setterServerResponse(""), 10000); //Auto chowanie server response
      setterInputError("");
      setterTitle("");
      setterBody("");
      setterUserID("");

      fetchPosts(); //Refresh, nie zadziala przez to ze API ma hardcoded dane
    } catch (err) {
      setterMessage("Error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.boldedHeader}>
        Programowanie aplikacji / Polaczenie do serwera, pobranie i zapis
        danych. Album: 56432
      </Text>
      {/* Loading  indicator display */}
      {loading && <ActivityIndicator size="medium" />}{" "}
      {/* Error indicator display */}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      {message ? <Text style={styles.inputError}>{message}</Text> : null}
      <FlatList //Polecenie 4
        style={{ flex: 1 }}
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={render}
        contentContainerStyle={{paddingBottom: 250}}
      />
      <View style={styles.form}>
        {inputError ? (
          <Text style={styles.inputError}>{inputError}</Text>
        ) : null}
        {successMessage ? (
          <Text style={styles.successMessage}>{successMessage}</Text>
        ) : null}
        {serverResponse ? (
          <View style={styles.serverResponse}>
            <Text style={styles.bolded}>SERVER RESPONSE</Text>
            <Text>ID: {serverResponse.id}</Text>
            <Text>Title: {serverResponse.title}</Text>
            <Text>Body: {serverResponse.body}</Text>
            <Text>UserID: {serverResponse.userId}</Text>
          </View>
        ) : null}
        <View style={{ borderWidth: 1, padding: 8 }}>
          <Text style={styles.inputHeader}>Title:</Text>
          <TextInput
            placeholder="Enter Title"
            value={title}
            onChangeText={setterTitle}
            style={styles.input}
          />
          <Text style={styles.inputHeader}>Body:</Text>
          <TextInput
            placeholder="Enter Description"
            value={body}
            onChangeText={setterBody}
            style={styles.input}
          />
          <Text style={styles.inputHeader}>UserID:</Text>
          <TextInput
            placeholder="Enter UserID"
            value={userId}
            onChangeText={(text) => setterUserID(text.replace(/[^0-9]/g, ""))} //Tylko liczby
            style={[styles.input, { marginBottom: 8 }]}
          />

          <Button title="Send" onPress={post} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f8fa",
    padding: 8,
  },
  paragraph: {
    margin: 8,
    fontSize: 16,
    textAlign: "center",
  },
  h1: {
    margin: 28,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
  h2: {
    margin: 16,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  post: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#D1CED6",
    borderWidth: 1,
    marginBottom: 10,
    marginRight: "40%",
  },
  bolded: {
    fontWeight: "bold",
  },
  boldedHeader: {
    fontWeight: "bold",
    fontSize: 24,
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 24,
  },
  content: {
    marginLeft: 8,
  },
  inputError: {
    color: "red",
    fontWeight: "bold",
    fontSize: 18,
  },
  inputHeader: {
    fontStyle: "italic",
    fontSize: 16,
  },
  input: {
    backgroundColor: "#e9eef3",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 8,
    borderRadius: 6,
  },
  successMessage: {
    color: "green",
    fontWeight: "bold",
  },
  serverResponse: {
    backgroundColor: "#90F0A7",
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  form: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 4,
    borderTopWidth: 1,
    borderColor: "#ccc",
    maxHeight: 450,
  },
});
