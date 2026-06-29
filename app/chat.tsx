import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = () => {
    if (message.trim() === '') return;

    setMessages([...messages, message]);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>

      <Text style={styles.name}>Sample Chat</Text>

      <View style={styles.messages}>
        <View style={styles.messageLeft}>
          <Text>Hello!</Text>
        </View>

        <View style={styles.messageRight}>
          <Text>Hi! How are you?</Text>
        </View>

        <View style={styles.messageLeft}>
          <Text>I'm doing great.</Text>
        </View>

        {/* User Messages */}
        {messages.map((msg, index) => (
          <View key={index} style={styles.messageRight}>
            <Text>{msg}</Text>
          </View>
        ))}
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={message}
          onChangeText={setMessage}
        />

        <Pressable
          style={styles.sendButton}
          onPress={handleSend}
        >
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },

  messages: {
    flex: 1,
    paddingHorizontal: 15,
  },

  messageLeft: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignSelf: 'flex-start',
    maxWidth: '75%',
  },

  messageRight: {
    backgroundColor: '#DCF8C6',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignSelf: 'flex-end',
    maxWidth: '75%',
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },

  input: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
  },

  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});